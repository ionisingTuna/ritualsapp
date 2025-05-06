
import { useState, useEffect, useCallback } from 'react';
import { Habit, HabitStatus } from '@/types/habit';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Load habits from localStorage
  useEffect(() => {
    const storedHabits = localStorage.getItem('habits');
    if (storedHabits) {
      try {
        setHabits(JSON.parse(storedHabits));
      } catch (e) {
        console.error("Failed to parse stored habits", e);
      }
    }
    setLoading(false);
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('habits', JSON.stringify(habits));
    }
  }, [habits, loading]);

  // Get today's date in YYYY-MM-DD format
  const getToday = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  // Add a new habit
  const addHabit = useCallback((label: string, target: number, period: 'day' | 'week' | 'month'): void => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      label,
      frequency: { target, period },
      completed: {},
      created: getToday(),
    };
    setHabits(prevHabits => [...prevHabits, newHabit]);
  }, []);

  // Toggle completion status for a habit on the current day
  const toggleHabitCompletion = useCallback((habitId: string): void => {
    const today = getToday();
    
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const wasCompleted = habit.completed[today] || false;
          return {
            ...habit,
            completed: {
              ...habit.completed,
              [today]: !wasCompleted
            }
          };
        }
        return habit;
      })
    );
  }, []);

  // Delete a habit
  const deleteHabit = useCallback((habitId: string): void => {
    setHabits(prevHabits => prevHabits.filter(habit => habit.id !== habitId));
  }, []);
  
  // Calculate habit status (completion rate and streak)
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    const today = getToday();
    const completed = habit.completed[today] || false;
    
    // Calculate streak
    let streak = 0;
    const currentDate = new Date();
    
    while (true) {
      const dateString = new Date(
        currentDate.setDate(currentDate.getDate() - streak)
      ).toISOString().split('T')[0];
      
      if (habit.completed[dateString]) {
        streak++;
      } else {
        break;
      }
    }
    
    // Calculate percentage complete for today
    const allHabits = habits.length;
    const completedHabits = habits.filter(h => h.completed[today]).length;
    const percentComplete = allHabits > 0 ? Math.round((completedHabits / allHabits) * 100) : 0;
    
    return { completed, streak, percentComplete };
  }, [habits]);

  // Import habits from JSON
  const importHabits = useCallback((jsonData: string): boolean => {
    try {
      const importedHabits = JSON.parse(jsonData);
      if (Array.isArray(importedHabits) && importedHabits.every(h => 
        typeof h === 'object' && 
        typeof h.id === 'string' && 
        typeof h.label === 'string' && 
        typeof h.frequency === 'object'
      )) {
        setHabits(importedHabits);
        return true;
      }
      return false;
    } catch (e) {
      console.error("Failed to import habits", e);
      return false;
    }
  }, []);

  // Export habits as JSON
  const exportHabits = useCallback((): string => {
    return JSON.stringify(habits, null, 2);
  }, [habits]);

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
