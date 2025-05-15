
import { useCallback } from 'react';
import { Habit } from '@/types/habit';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { getToday } from '@/utils/habitUtils';

export function useUpdateMetrics(habits: Habit[]) {
  const { user } = useAuth();

  // Update the habit metrics in the database
  const updateHabitMetrics = useCallback(async () => {
    if (!user || habits.length === 0) return;
    
    try {
      const today = getToday();
      
      // Calculate completion metrics
      const totalHabits = habits.length;
      const completedHabits = habits.filter(habit => habit.completed[today]).length;
      const completionPercentage = Math.round((completedHabits / totalHabits) * 100);
      
      // Upsert into habit_metrics table
      const { error } = await supabase
        .from('habit_metrics')
        .upsert({
          user_id: user.id,
          date: today,
          completion_percentage: completionPercentage,
          total_habits: totalHabits,
          completed_habits: completedHabits,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id, date'
        });
        
      if (error) {
        console.error("Error updating metrics:", error);
      }
    } catch (error) {
      console.error("Error in updateHabitMetrics:", error);
    }
  }, [user, habits]);

  return { updateHabitMetrics };
}
