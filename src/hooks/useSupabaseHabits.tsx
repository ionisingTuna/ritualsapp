
import { useCallback } from 'react';
import { Habit, HabitStatus } from '@/types/habit';
import { useAuth } from '@/context/AuthContext';
import { calculateHabitStatus } from '@/utils/habitUtils';
import { useHabitMetrics } from '@/hooks/useHabitMetrics';
import { useHabitImportExport } from '@/hooks/useHabitImportExport';
import { useFetchHabits } from '@/hooks/useFetchHabits';
import { useHabitOperations } from '@/hooks/useHabitOperations';
import { useUpdateMetrics } from '@/hooks/useUpdateMetrics';

export const useSupabaseHabits = () => {
  const { user } = useAuth();
  const { habits, loading, fetchHabits } = useFetchHabits();
  const { updateHabitMetrics } = useUpdateMetrics(habits);
  const { addHabit, toggleHabitCompletion, deleteHabit } = useHabitOperations(habits, fetchHabits, updateHabitMetrics);
  
  // Calculate habit status
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    return calculateHabitStatus(habit, habits);
  }, [habits]);

  // Setup additional hooks
  const metrics = useHabitMetrics(habits);
  const { importHabits, exportHabits } = useHabitImportExport(habits, fetchHabits);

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
