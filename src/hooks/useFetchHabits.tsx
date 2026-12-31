
import { useState, useEffect, useCallback } from 'react';
import { reportCloudHabitLoadFailure } from './cloud-monitoring.js';
import { Habit } from '@/types/habit';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/context/AuthContext';

export function useFetchHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Load habits from Supabase
  const fetchHabits = useCallback(async () => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      // Fetch habits
      const { data: habitsData, error: habitsError } = await supabase
        .from('habits')
        .select('*')
        .order('created_at', { ascending: true });

      if (habitsError) throw habitsError;

      // Fetch every completion, a page at a time, so past days show in history
      const pageSize = 1000;
      const completionsData: { habit_id: string; completed_date: string }[] = [];
      while (true) {
        const { data: page, error: completionsError } = await supabase
          .from('habit_completions')
          .select('habit_id, completed_date')
          .order('completed_date', { ascending: false })
          .order('habit_id', { ascending: true })
          .range(completionsData.length, completionsData.length + pageSize - 1);

        if (completionsError) throw completionsError;
        if (!page || page.length === 0) break;
        completionsData.push(...page);
      }

      // Transform data to match our Habit type
      const transformedHabits: Habit[] = habitsData.map(habit => {
        // Find completions for this habit
        const habitCompletions = completionsData.filter(
          completion => completion.habit_id === habit.id
        );
        
        // Create completed record
        const completed: Record<string, boolean> = {};
        habitCompletions.forEach(completion => {
          completed[completion.completed_date] = true;
        });

        // Ensure frequency_period is one of the allowed values
        const period = habit.frequency_period as 'day' | 'week' | 'month';

        return {
          id: habit.id,
          label: habit.label,
          frequency: {
            target: habit.target_frequency,
            period: period
          },
          completed,
          created: habit.created_at
        };
      });

      setHabits(transformedHabits);
    } catch (error) {
      reportCloudHabitLoadFailure(Boolean(user));
      console.error("Error loading habits:", error);
      toast({
        title: "Error loading habits",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  return {
    habits,
    setHabits,
    loading,
    fetchHabits
  };
}
