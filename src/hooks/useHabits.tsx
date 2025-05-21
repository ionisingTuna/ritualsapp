
import { useState, useEffect, useCallback } from 'react';
import { Habit, HabitStatus } from '@/types/habit';
import { getToday, calculateHabitStatus } from '@/utils/habitUtils';
import { toast } from '@/components/ui/use-toast';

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
        toast({
          title: "Error loading habits",
          description: "There was an issue loading your saved habits",
          variant: "destructive"
        });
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

  // Add a new habit - make it return a Promise to match the Supabase implementation
  const addHabit = useCallback(async (label: string, target: number, period: 'day' | 'week' | 'month'): Promise<void> => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      label,
      frequency: { target, period },
      completed: {},
      created: getToday(),
    };
    
    console.log("Adding new habit (local):", newHabit);
    setHabits(prevHabits => [...prevHabits, newHabit]);
    
    toast({
      title: "Habit added",
      description: `${label} has been added to your habits`
    });
    
    return Promise.resolve();
  }, []);

  // Toggle completion status for a habit on the current day
  const toggleHabitCompletion = useCallback(async (habitId: string): Promise<void> => {
    const today = getToday();
    console.log(`Toggling habit completion for habit ID: ${habitId} on date: ${today} (local implementation)`);
    
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const wasCompleted = habit.completed[today] || false;
          console.log(`Habit "${habit.label}" was ${wasCompleted ? 'completed' : 'not completed'}, toggling to ${!wasCompleted}`);
          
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
    
    return Promise.resolve();
  }, []);

  // Toggle completion status for a habit on a specific date
  const toggleHabitCompletionForDate = useCallback(async (habitId: string, date: string): Promise<void> => {
    console.log(`Toggling habit completion for habit ID: ${habitId} on date: ${date} (local implementation)`);
    
    setHabits(prevHabits => 
      prevHabits.map(habit => {
        if (habit.id === habitId) {
          const wasCompleted = habit.completed[date] || false;
          console.log(`Habit "${habit.label}" was ${wasCompleted ? 'completed' : 'not completed'} on ${date}, toggling to ${!wasCompleted}`);
          
          return {
            ...habit,
            completed: {
              ...habit.completed,
              [date]: !wasCompleted
            }
          };
        }
        return habit;
      })
    );
    
    return Promise.resolve();
  }, []);

  // Delete a habit
  const deleteHabit = useCallback(async (habitId: string): Promise<void> => {
    console.log(`Deleting habit with ID: ${habitId} (local implementation)`);
    
    setHabits(prevHabits => {
      const habitToDelete = prevHabits.find(h => h.id === habitId);
      console.log(`Found habit to delete: ${habitToDelete?.label || 'unknown'}`);
      
      return prevHabits.filter(habit => habit.id !== habitId);
    });
    
    toast({
      title: "Habit deleted",
      description: "The habit has been removed"
    });
    
    return Promise.resolve();
  }, []);
  
  // Calculate habit status (completion rate and streak)
  const getHabitStatus = useCallback((habit: Habit): HabitStatus => {
    return calculateHabitStatus(habit, habits);
  }, [habits]);

  // Import habits from JSON
  const importHabits = useCallback(async (jsonData: string): Promise<boolean> => {
    try {
      const importedHabits = JSON.parse(jsonData);
      if (Array.isArray(importedHabits) && importedHabits.every(h => 
        typeof h === 'object' && 
        typeof h.label === 'string' && 
        typeof h.frequency === 'object'
      )) {
        // Generate new UUIDs for imported habits to avoid collisions
        const processedHabits = importedHabits.map(h => ({
          ...h,
          id: h.id || crypto.randomUUID()
        }));
        setHabits(processedHabits);
        toast({
          title: "Import successful",
          description: `Imported ${processedHabits.length} habits`
        });
        return true;
      }
      toast({
        title: "Import failed",
        description: "Invalid data format",
        variant: "destructive"
      });
      return false;
    } catch (e) {
      console.error("Failed to import habits", e);
      toast({
        title: "Import failed",
        description: "Error parsing imported data",
        variant: "destructive"
      });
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
    toggleHabitCompletionForDate, 
    deleteHabit, 
    getHabitStatus,
    importHabits,
    exportHabits
  };
};
