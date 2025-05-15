
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { Habit, HabitStatus } from '@/types/habit';
import { toast } from '@/components/ui/use-toast';
import { getToday, calculateHabitStatus } from '@/utils/habitUtils';
import { useHabitMetrics } from '@/hooks/useHabitMetrics';
import { useHabitImportExport } from '@/hooks/useHabitImportExport';

export const useSupabaseHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useAuth();

  // Load habits from Supabase
  const fetchHabits = useCallback(async () => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }
    
    try {
      // Fetch habits
      const { data: habitsData, error: habitsError } = await supabase
        .from('habits')
        .select('*')
        .order('created_at', { ascending: true });

      if (habitsError) throw habitsError;

      // Fetch completions for today
      const today = getToday();
      const { data: completionsData, error: completionsError } = await supabase
        .from('habit_completions')
        .select('*')
        .eq('completed_date', today);

      if (completionsError) throw completionsError;

      // Transform data to match our Habit type
      const transformedHabits: Habit[] = habitsData.map(habit => {
        // Find completions for this habit
        const habitCompletions = completionsData.filter(
          completion => completion.habit_id === habit.id
        );
        
        // Create completed record
        const completed: Record<string, boolean> = {};
        habitCompletions.forEach(completion => {
          completed[completion.completed_date] = true;
        });

        // Ensure frequency_period is one of the allowed values
        const period = habit.frequency_period as 'day' | 'week' | 'month';

        return {
          id: habit.id,
          label: habit.label,
          frequency: {
            target: habit.target_frequency,
            period: period
          },
          completed,
          created: habit.created_at
        };
      });

      setHabits(transformedHabits);
    } catch (error) {
      console.error("Error loading habits:", error);
      toast({
        title: "Error loading habits",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  // Add a new habit
  const addHabit = useCallback(async (label: string, target: number, period: 'day' | 'week' | 'month'): Promise<void> => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('habits')
        .insert({
          label,
          target_frequency: target,
          frequency_period: period,
          user_id: user.id
        })
        .select()
        .single();
      
      if (error) throw error;
      
      // Add the new habit to state
      const newHabit: Habit = {
        id: data.id,
        label: data.label,
        frequency: {
          target: data.target_frequency,
          period: data.frequency_period as 'day' | 'week' | 'month'
        },
        completed: {},
        created: data.created_at
      };
      
      setHabits(prev => [...prev, newHabit]);
      
      // After adding a habit, update the metrics
      await metrics.updateHabitMetrics();
    } catch (error) {
      console.error("Error adding habit:", error);
      toast({
        title: "Error adding habit",
        description: "Please try again",
        variant: "destructive"
      });
    }
  }, [user]);

  // Toggle completion status for a habit on the current day
  const toggleHabitCompletion = useCallback(async (habitId: string): Promise<void> => {
    if (!user) return;
    
    const today = getToday();
    const habit = habits.find(h => h.id === habitId);
    
    if (!habit) return;
    
    const wasCompleted = habit.completed[today] || false;
    
    try {
      if (wasCompleted) {
        // Delete completion
        const { error } = await supabase
          .from('habit_completions')
          .delete()
          .match({ 
            habit_id: habitId, 
            completed_date: today,
            user_id: user.id 
          });
          
        if (error) throw error;
      } else {
        // Insert completion
        const { error } = await supabase
          .from('habit_completions')
          .insert({
            habit_id: habitId,
            completed_date: today,
            user_id: user.id
          });
          
        if (error) throw error;
      }
      
      // Update local state
      setHabits(prevHabits => 
        prevHabits.map(h => {
          if (h.id === habitId) {
            return {
              ...h,
              completed: {
                ...h.completed,
                [today]: !wasCompleted
              }
            };
          }
          return h;
        })
      );

      // After toggling habit completion, update the metrics
      await metrics.updateHabitMetrics();
    } catch (error) {
      console.error("Error toggling habit:", error);
      toast({
        title: "Error updating habit",
        description: "Please try again",
        variant: "destructive"
      });
    }
  }, [habits, user]);

  // Delete a habit
  const deleteHabit = useCallback(async (habitId: string): Promise<void> => {
    if (!user) return;
    
    try {
      const { error } = await supabase
        .from('habits')
        .delete()
        .eq('id', habitId)
        .eq('user_id', user.id);
        
      if (error) throw error;
      
      // Update local state
      setHabits(prevHabits => prevHabits.filter(habit => habit.id !== habitId));

      // Update metrics after deleting a habit
      await metrics.updateHabitMetrics();
    } catch (error) {
      console.error("Error deleting habit:", error);
      toast({
        title: "Error deleting habit",
        description: "Please try again",
        variant: "destructive"
      });
    }
  }, [user]);
  
  // Calculate habit status 
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    return calculateHabitStatus(habit, habits);
  }, [habits]);

  // Setup hooks
  const metrics = useHabitMetrics(habits);
  const { importHabits, exportHabits } = useHabitImportExport(habits, fetchHabits);

  // Update metrics whenever habits change
  useEffect(() => {
    if (user && habits.length > 0 && !loading) {
      metrics.updateHabitMetrics();
    }
  }, [habits, user, loading]);

  return { 
    habits, 
    loading, 
    addHabit, 
    toggleHabitCompletion, 
    deleteHabit, 
    getHabitStatus,
    importHabits,
    exportHabits
  };
};
