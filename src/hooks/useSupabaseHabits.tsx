
import { useCallback } from 'react';
import { Habit, HabitStatus } from '@/types/habit';
import { useAuth } from '@/context/AuthContext';
import { calculateHabitStatus } from '@/utils/habitUtils';
import { useHabitMetrics } from '@/hooks/useHabitMetrics';
import { useHabitImportExport } from '@/hooks/useHabitImportExport';
import { useFetchHabits } from '@/hooks/useFetchHabits';
import { useHabitOperations } from '@/hooks/useHabitOperations';
import { useUpdateMetrics } from '@/hooks/useUpdateMetrics';
import { useState, useEffect } from 'react';

export const useSupabaseHabits = () => {
  const { user } = useAuth();
  const { habits, loading, fetchHabits } = useFetchHabits();
  const { updateHabitMetrics } = useUpdateMetrics(habits);
  const { addHabit, toggleHabitCompletion, deleteHabit, toggleHabitCompletionForDate } = useHabitOperations(habits, fetchHabits, updateHabitMetrics);
  
  // Calculate habit status
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    return calculateHabitStatus(habit, habits);
  }, [habits]);

  // Setup additional hooks
  const { loading: metricsLoading, updateHabitMetrics: updateMetrics } = useHabitMetrics(habits);
  const { importHabits, exportHabits } = useHabitImportExport(habits, fetchHabits);
  
  // Calculate streak and metrics data
  const [streak, setStreak] = useState<number>(0);
  const [averageCompletion, setAverageCompletion] = useState<number>(0);
  const [metrics, setMetrics] = useState<any[]>([]);
  
  // Fetch metrics data from Supabase
  useEffect(() => {
    const fetchMetricsData = async () => {
      if (!user) return;
      
      try {
        const { data } = await fetch('/api/metrics').then(res => res.json());
        if (data) {
          setMetrics(data.metrics || []);
          setStreak(data.streak || 0);
          setAverageCompletion(data.averageCompletion || 0);
        }
      } catch (error) {
        console.error("Error fetching metrics:", error);
      }
    };
    
    fetchMetricsData();
  }, [user, habits]);

  return { 
    habits, 
    loading, 
    addHabit, 
    toggleHabitCompletion,
    toggleHabitCompletionForDate, 
    deleteHabit, 
    getHabitStatus,
    importHabits,
    exportHabits,
    streak,
    metrics,
    averageCompletion
  };
};
