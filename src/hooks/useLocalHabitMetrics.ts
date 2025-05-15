
import { useState, useEffect, useCallback } from 'react';
import { Habit } from '@/types/habit';
import { getToday } from '@/utils/habitUtils';

interface DailyMetric {
  date: string;
  completion_percentage: number;
  total_habits: number;
  completed_habits: number;
}

export const useLocalHabitMetrics = (habits: Habit[]) => {
  const [metrics, setMetrics] = useState<DailyMetric[]>([]);
  const [loading, setLoading] = useState(true);

  // Load metrics from localStorage
  useEffect(() => {
    const storedMetrics = localStorage.getItem('habit_metrics');
    if (storedMetrics) {
      try {
        setMetrics(JSON.parse(storedMetrics));
      } catch (e) {
        console.error("Failed to parse stored metrics", e);
      }
    }
    setLoading(false);
  }, []);

  // Update metrics whenever habits change
  useEffect(() => {
    if (!loading && habits.length > 0) {
      updateMetrics();
    }
  }, [habits, loading]);

  // Save metrics to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('habit_metrics', JSON.stringify(metrics));
    }
  }, [metrics, loading]);

  // Calculate and update metrics
  const updateMetrics = useCallback(() => {
    const today = getToday();
    
    // Calculate today's metrics
    const totalHabits = habits.length;
    const completedHabits = habits.filter(habit => habit.completed[today]).length;
    const completionPercentage = Math.round((completedHabits / totalHabits) * 100);
    
    // Check if we already have metrics for today
    const todayMetricIndex = metrics.findIndex(metric => metric.date === today);
    
    if (todayMetricIndex >= 0) {
      // Update existing metric for today
      setMetrics(prevMetrics => 
        prevMetrics.map((metric, index) => 
          index === todayMetricIndex
            ? { ...metric, completion_percentage: completionPercentage, total_habits: totalHabits, completed_habits: completedHabits }
            : metric
        )
      );
    } else {
      // Add new metric for today
      const newMetric = {
        date: today,
        completion_percentage: completionPercentage,
        total_habits: totalHabits,
        completed_habits: completedHabits
      };
      
      setMetrics(prevMetrics => [...prevMetrics, newMetric]);
    }
  }, [habits, metrics]);

  // Get metrics for the last 30 days
  const getThirtyDayMetrics = useCallback(() => {
    // Sort metrics by date in ascending order
    const sortedMetrics = [...metrics].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    // Only return the most recent 30 entries
    return sortedMetrics.slice(-30);
  }, [metrics]);

  // Calculate current streak
  const getCurrentStreak = useCallback(() => {
    if (habits.length === 0) return 0;
    
    let streak = 0;
    const today = getToday();
    const dateObj = new Date(today);
    
    while (true) {
      const dateString = dateObj.toISOString().split('T')[0];
      
      // Find metric for this date
      const metric = metrics.find(m => m.date === dateString);
      
      // If there's no metric for this date or no habits were completed, break the streak
      if (!metric || metric.completed_habits === 0) break;
      
      // If we have a metric and at least one habit was completed, increment streak
      streak++;
      
      // Move to previous day
      dateObj.setDate(dateObj.getDate() - 1);
    }
    
    return streak;
  }, [habits.length, metrics]);

  // Calculate average completion rate
  const getAverageCompletion = useCallback(() => {
    if (metrics.length === 0) return 0;
    
    const sum = metrics.reduce((acc, metric) => acc + metric.completion_percentage, 0);
    return Math.round(sum / metrics.length);
  }, [metrics]);

  return {
    metrics: getThirtyDayMetrics(),
    updateMetrics,
    loading,
    streak: getCurrentStreak(),
    averageCompletion: getAverageCompletion()
  };
};
