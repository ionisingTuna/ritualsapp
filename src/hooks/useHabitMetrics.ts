
import { useState, useCallback } from 'react';
import { Habit } from '@/types/habit';
import { supabase } from '@/integrations/supabase/client';
import { getToday } from '@/utils/habitUtils';
import { useAuth } from '@/context/AuthContext';

export const useHabitMetrics = (habits: Habit[]) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  // Update habit metrics in the database
  const updateHabitMetrics = useCallback(async () => {
    if (!user || habits.length === 0) return;
    
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  }, [habits, user]);

  return { updateHabitMetrics, loading };
};
