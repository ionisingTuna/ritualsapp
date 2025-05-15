
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { Habit, HabitStatus } from '@/types/habit';
import { toast } from '@/components/ui/use-toast';

export const useSupabaseHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useAuth();

  // Get today's date in YYYY-MM-DD format
  const getToday = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  // Load habits from Supabase
  useEffect(() => {
    const fetchHabits = async () => {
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
    };

    fetchHabits();
  }, [user]);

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
      await updateHabitMetrics();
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
      await updateHabitMetrics();
    } catch (error) {
      console.error("Error deleting habit:", error);
      toast({
        title: "Error deleting habit",
        description: "Please try again",
        variant: "destructive"
      });
    }
  }, [user]);
  
  // Calculate habit status (completion rate and streak)
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    const today = getToday();
    const completed = habit.completed[today] || false;
    
    // Calculate streak
    let streak = 0;
    const currentDate = new Date();
    
    while (true) {
      const dateString = new Date(
        currentDate.setDate(currentDate.getDate() - streak)
      ).toISOString().split('T')[0];
      
      if (habit.completed[dateString]) {
        streak++;
      } else {
        break;
      }
    }
    
    // Calculate percentage complete for today
    const allHabits = habits.length;
    const completedHabits = habits.filter(h => h.completed[today]).length;
    const percentComplete = allHabits > 0 ? Math.round((completedHabits / allHabits) * 100) : 0;
    
    return { completed, streak, percentComplete };
  }, [habits]);

  // Update habit metrics in the database
  const updateHabitMetrics = useCallback(async () => {
    if (!user || habits.length === 0) return;
    
    const today = getToday();
    const completedHabits = habits.filter(h => h.completed[today]).length;
    const totalHabits = habits.length;
    const completionPercentage = Math.round((completedHabits / totalHabits) * 100);
    
    try {
      // Check if we already have an entry for today
      const { data: existingData } = await supabase
        .from('habit_metrics')
        .select('id')
        .eq('user_id', user.id)
        .eq('date', today)
        .single();
      
      if (existingData) {
        // Update existing entry
        await supabase
          .from('habit_metrics')
          .update({
            completed_habits: completedHabits,
            total_habits: totalHabits,
            completion_percentage: completionPercentage,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingData.id);
      } else {
        // Create new entry
        await supabase
          .from('habit_metrics')
          .insert({
            user_id: user.id,
            date: today,
            completed_habits: completedHabits,
            total_habits: totalHabits,
            completion_percentage: completionPercentage
          });
      }
    } catch (error) {
      console.error("Error updating metrics:", error);
      // Don't show a toast for this - it's a background operation
    }
  }, [habits, user]);

  // Update metrics whenever habits change
  useEffect(() => {
    if (user && habits.length > 0 && !loading) {
      updateHabitMetrics();
    }
  }, [habits, user, loading, updateHabitMetrics]);

  // Import habits from JSON
  const importHabits = useCallback(async (jsonData: string): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const importedHabits = JSON.parse(jsonData);
      if (!Array.isArray(importedHabits)) return false;
      
      // Validate the structure
      const validHabits = importedHabits.filter(h => 
        typeof h === 'object' && 
        typeof h.label === 'string' && 
        typeof h.frequency === 'object' &&
        typeof h.frequency.target === 'number' &&
        ['day', 'week', 'month'].includes(h.frequency.period)
      );
      
      if (validHabits.length === 0) return false;
      
      // Insert the habits
      for (const habit of validHabits) {
        await supabase.from('habits').insert({
          label: habit.label,
          target_frequency: habit.frequency.target,
          frequency_period: habit.frequency.period,
          user_id: user.id
        });
      }
      
      // Reload habits
      const { data } = await supabase
        .from('habits')
        .select('*')
        .order('created_at', { ascending: true });
      
      // Transform and update state
      if (data) {
        const newHabits: Habit[] = data.map(habit => ({
          id: habit.id,
          label: habit.label,
          frequency: {
            target: habit.target_frequency,
            period: habit.frequency_period as 'day' | 'week' | 'month'
          },
          completed: {},
          created: habit.created_at
        }));
        
        setHabits(newHabits);
      }
      
      toast({
        title: "Import successful",
        description: `Imported ${validHabits.length} habits`
      });

      // Update metrics after import
      await updateHabitMetrics();
      
      return true;
    } catch (error) {
      console.error("Error importing habits:", error);
      toast({
        title: "Import failed",
        description: "Invalid data format",
        variant: "destructive"
      });
      return false;
    }
  }, [user, updateHabitMetrics]);

  // Export habits as JSON
  const exportHabits = useCallback((): string => {
    // Create a simplified version for export
    const exportData = habits.map(habit => ({
      label: habit.label,
      frequency: habit.frequency
    }));
    
    return JSON.stringify(exportData, null, 2);
  }, [habits]);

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
