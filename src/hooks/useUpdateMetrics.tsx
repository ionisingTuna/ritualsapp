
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

      // Get previous metrics to calculate streak
      const { data: existingMetrics, error: metricsError } = await supabase
        .from('habit_metrics')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .limit(30);

      if (metricsError) throw metricsError;

      // Calculate streak
      let currentStreak = 0;

      if (existingMetrics && existingMetrics.length > 0) {
        // If today's completion is 100%, count it for streak
        if (completionPercentage >= 100) {
          currentStreak = 1;
          
          // Check previous days for streak continuation
          for (let i = 0; i < existingMetrics.length; i++) {
            const metric = existingMetrics[i];
            
            // Skip today's entry if it exists
            if (metric.date === today) continue;
            
            // If the previous day had 100% completion, add to streak
            if (metric.completion_percentage >= 100) {
              currentStreak++;
            } else {
              // Break when we hit first day below 100%
              break;
            }
          }
        }
      } else if (completionPercentage >= 100) {
        // No previous metrics but today is complete
        currentStreak = 1;
      }
      
      // Upsert into habit_metrics table
      const { error } = await supabase
        .from('habit_metrics')
        .upsert({
          user_id: user.id,
          date: today,
          completion_percentage: completionPercentage,
          total_habits: totalHabits,
          completed_habits: completedHabits,
          updated_at: new Date().toISOString(),
          streak: currentStreak // Store the current streak
        }, {
          onConflict: 'user_id,date'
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
