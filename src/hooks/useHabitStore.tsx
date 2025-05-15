
import { useAuth } from '@/context/AuthContext';
import { useHabits } from '@/hooks/useHabits';
import { useSupabaseHabits } from '@/hooks/useSupabaseHabits';
import { useLocalHabitMetrics } from './useLocalHabitMetrics';

export const useHabitStore = () => {
  const { user } = useAuth();
  
  // Use local storage implementation if user is not logged in
  const localHabits = useHabits();
  // Use Supabase implementation if user is logged in
  const supabaseHabits = useSupabaseHabits();
  
  // Use the metrics based on whether user is logged in or not
  const localMetrics = useLocalHabitMetrics(localHabits.habits);
  
  // Return the appropriate implementation based on user login status
  if (user) {
    return { ...supabaseHabits };
  } else {
    return { 
      ...localHabits,
      metrics: localMetrics.metrics,
      streak: localMetrics.streak,
      averageCompletion: localMetrics.averageCompletion
    };
  }
};
