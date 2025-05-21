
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
    console.log("Using Supabase habit implementation (user is authenticated)");
    return { 
      ...supabaseHabits,
      // These ensure the Supabase implementation has the same interface as local
      metrics: supabaseHabits.metrics || [],
      streak: supabaseHabits.streak || 0,
      averageCompletion: supabaseHabits.averageCompletion || 0
    };
  } else {
    console.log("Using local habit implementation (user is not authenticated)");
    return { 
      ...localHabits,
      metrics: localMetrics.metrics,
      streak: localMetrics.streak,
      averageCompletion: localMetrics.averageCompletion,
      // Make sure all functions return Promises for consistent typing
      toggleHabitCompletion: localHabits.toggleHabitCompletion,
      toggleHabitCompletionForDate: localHabits.toggleHabitCompletionForDate,
      deleteHabit: localHabits.deleteHabit,
      addHabit: localHabits.addHabit,
      importHabits: async (jsonData: string): Promise<boolean> => {
        return Promise.resolve(localHabits.importHabits(jsonData));
      }
    };
  }
};
