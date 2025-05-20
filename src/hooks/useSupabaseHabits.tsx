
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
import { supabase } from '@/integrations/supabase/client';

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
        // Direct Supabase query instead of fetch API to avoid HTML responses
        const { data, error } = await supabase
          .from('habit_metrics')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })
          .limit(30);
          
        if (error) throw error;
        
        if (data) {
          setMetrics(data || []);
          
          // Calculate streak and average completion
          let currentStreak = 0;
          let completionSum = 0;
          let completionCount = 0;
          
          data.forEach(metric => {
            completionSum += metric.completion_percentage || 0;
            completionCount++;
            
            if (metric.completion_percentage >= 100) {
              currentStreak++;
            } else {
              // Stop counting streak once broken
              if (currentStreak === 0) {
                currentStreak = 0;
              }
            }
          });
          
          setStreak(currentStreak);
          setAverageCompletion(completionCount > 0 ? 
            Math.round(completionSum / completionCount) : 0);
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
