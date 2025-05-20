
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

// Define a type for the metrics data that includes the streak field
interface HabitMetric {
  id: string;
  user_id: string;
  date: string;
  completed_habits: number;
  total_habits: number;
  completion_percentage: number;
  created_at: string;
  updated_at: string;
  streak: number | null; // Add streak property to match the database schema
}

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
  const [metrics, setMetrics] = useState<HabitMetric[]>([]); // Use the typed interface
  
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
          
          // Find today's entry or most recent entry for streak
          if (data.length > 0) {
            const today = new Date().toISOString().split('T')[0];
            const todayMetric = data.find(metric => metric.date === today);
            
            if (todayMetric && todayMetric.streak) {
              // Use the streak directly from today's entry
              setStreak(todayMetric.streak || 0);
            } else {
              // Calculate streak from consecutive days with 100% completion
              let currentStreak = 0;
              for (const metric of data) {
                if (metric.completion_percentage >= 100) {
                  currentStreak++;
                } else {
                  break; // Stop counting once we find a day below 100%
                }
              }
              setStreak(currentStreak);
            }
            
            // Calculate average completion
            const completionSum = data.reduce((sum, metric) => sum + (metric.completion_percentage || 0), 0);
            setAverageCompletion(data.length > 0 ? Math.round(completionSum / data.length) : 0);
          } else {
            setStreak(0);
            setAverageCompletion(0);
          }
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
