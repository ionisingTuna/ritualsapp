
import { useState, useCallback } from 'react';
import { Habit } from '@/types/habit';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/context/AuthContext';
import { getToday } from '@/utils/habitUtils';

export function useHabitOperations(habits: Habit[], fetchHabits: () => Promise<void>, updateMetrics: () => Promise<void>) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  // Add a new habit
  const addHabit = useCallback(async (label: string, target: number, period: 'day' | 'week' | 'month'): Promise<void> => {
    if (!user) return;
    setLoading(true);
    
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
      
      // After adding a habit, refresh habits and update metrics
      await fetchHabits();
      await updateMetrics();
      
      toast({
        title: "Habit added",
        description: `${label} has been added to your habits`
      });
    } catch (error) {
      console.error("Error adding habit:", error);
      toast({
        title: "Error adding habit",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [user, fetchHabits, updateMetrics]);

  // Toggle completion status for a habit on the current day
  const toggleHabitCompletion = useCallback(async (habitId: string): Promise<void> => {
    const today = getToday();
    console.log(`Toggling habit completion for habit ID: ${habitId} on date: ${today}`);
    return toggleHabitCompletionForDate(habitId, today);
  }, []);
  
  // Toggle completion status for a habit on a specific date
  const toggleHabitCompletionForDate = useCallback(async (habitId: string, date: string): Promise<void> => {
    if (!user) return;
    setLoading(true);
    
    const habit = habits.find(h => h.id === habitId);
    
    if (!habit) {
      console.error(`Habit with ID ${habitId} not found`);
      setLoading(false);
      return;
    }

    try {
      // First, query to check if the completion already exists
      const { data: existingData, error: queryError } = await supabase
        .from('habit_completions')
        .select('*')
        .eq('habit_id', habitId)
        .eq('completed_date', date)
        .eq('user_id', user.id);
        
      if (queryError) throw queryError;
      
      const isCurrentlyCompleted = existingData && existingData.length > 0;
      console.log(`Habit "${habit.label}" for ${date}: currently ${isCurrentlyCompleted ? 'completed' : 'not completed'}`);
      
      if (isCurrentlyCompleted) {
        // If completion exists, delete it (mark as incomplete)
        console.log(`Removing completion for habit "${habit.label}" on ${date}`);
        const { error } = await supabase
          .from('habit_completions')
          .delete()
          .eq('habit_id', habitId)
          .eq('completed_date', date)
          .eq('user_id', user.id);
          
        if (error) throw error;
      } else {
        // If completion doesn't exist, insert it (mark as complete)
        console.log(`Adding completion for habit "${habit.label}" on ${date}`);
        const { error } = await supabase
          .from('habit_completions')
          .insert({
            habit_id: habitId,
            completed_date: date,
            user_id: user.id
          });
          
        if (error) throw error;
      }
      
      // After toggling completion, refresh habits and update metrics
      await fetchHabits();
      await updateMetrics();
    } catch (error) {
      console.error("Error toggling habit:", error);
      toast({
        title: "Error updating habit",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [habits, user, fetchHabits, updateMetrics]);

  // Delete a habit
  const deleteHabit = useCallback(async (habitId: string): Promise<void> => {
    if (!user) return;
    setLoading(true);
    
    console.log(`Deleting habit with ID: ${habitId}`);
    
    try {
      const { error } = await supabase
        .from('habits')
        .delete()
        .eq('id', habitId)
        .eq('user_id', user.id);
        
      if (error) throw error;
      
      // After deleting a habit, refresh habits and update metrics
      await fetchHabits();
      await updateMetrics();
      
      toast({
        title: "Habit deleted",
        description: "The habit has been removed"
      });
    } catch (error) {
      console.error("Error deleting habit:", error);
      toast({
        title: "Error deleting habit",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [user, fetchHabits, updateMetrics]);

  return {
    addHabit,
    toggleHabitCompletion,
    toggleHabitCompletionForDate,
    deleteHabit,
    loading
  };
}
