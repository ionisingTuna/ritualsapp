
import { useState, useEffect } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';
import { HabitShape } from '@/types/habit';

export const useHabitDisplay = () => {
  const { 
    habits, 
    toggleHabitCompletion, 
    toggleHabitCompletionForDate,
    deleteHabit, 
    getHabitStatus,
    importHabits,
    exportHabits,
    streak,
  } = useHabitStore();

  const [zenMode, setZenMode] = useState<boolean>(false);
  const [habitShape, setHabitShape] = useState<HabitShape>('circle');
  const [viewMode, setViewMode] = useState<'grid' | 'history'>('grid');
  const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});
  const [todayPercent, setTodayPercent] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [today, setToday] = useState<string>(new Date().toDateString());
  const [showAddHabitForm, setShowAddHabitForm] = useState<boolean>(false);

  // Check for day change
  useEffect(() => {
    const checkDayChange = () => {
      const newDay = new Date().toDateString();
      if (newDay !== today) {
        setToday(newDay);
      }
    };

    // Check every minute
    const interval = setInterval(checkDayChange, 60000);
    return () => clearInterval(interval);
  }, [today]);

  // Update habit status
  useEffect(() => {
    const newCompletionStatus: Record<string, boolean> = {};
    let completedCount = 0;
    
    habits.forEach(habit => {
      const status = getHabitStatus(habit);
      newCompletionStatus[habit.id] = status.completed;
      if (status.completed) completedCount++;
    });
    
    setCompletionStatus(newCompletionStatus);
    setTodayPercent(habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0);
    
    // Use the streak from the habit store if available, otherwise calculate it here
    if (streak !== undefined) {
      setCurrentStreak(streak);
    } else {
      // Calculate the current streak as the maximum streak among all habits
      if (habits.length > 0) {
        const maxStreak = Math.max(...habits.map(habit => getHabitStatus(habit).streak));
        setCurrentStreak(maxStreak);
      } else {
        setCurrentStreak(0);
      }
    }
  }, [habits, getHabitStatus, streak]);

  // Handle toggling a habit - simplified direct function
  const handleToggleHabit = (habitId: string) => {
    toggleHabitCompletion(habitId);
  };

  // Handle toggling a habit for a specific date - simplified direct function
  const handleToggleHabitForDate = (habitId: string, date: string) => {
    toggleHabitCompletionForDate(habitId, date);
  };

  // Handle deleting a habit - simplified direct function
  const handleDeleteHabit = (habitId: string) => {
    deleteHabit(habitId);
  };

  // Handle showing the add habit form - making sure it's visible and scrolled to
  const handleShowAddHabitForm = () => {
    console.log("handleShowAddHabitForm called in useHabitDisplay hook");
    
    // Always switch to grid view first
    if (viewMode !== 'grid') {
      console.log("Switching to grid view");
      setViewMode('grid');
    }
    
    // Force this to run after the view state has been updated
    setTimeout(() => {
      // Show the form
      console.log("Setting showAddHabitForm to true");
      setShowAddHabitForm(true);
    }, 10);
  };

  // Handle toggling the habit shape
  const handleToggleShape = () => {
    setHabitShape(prev => prev === 'square' ? 'circle' : 'square');
  };

  // Handle toggling the view mode
  const handleToggleViewMode = (mode: 'grid' | 'history') => {
    setViewMode(mode);
    
    // Hide the form when switching away from grid view
    if (mode !== 'grid') {
      setShowAddHabitForm(false);
    }
  };

  return {
    habits,
    completionStatus,
    todayPercent,
    currentStreak,
    habitShape,
    zenMode,
    viewMode,
    showAddHabitForm,
    setZenMode,
    setHabitShape,
    handleToggleHabit,
    handleToggleHabitForDate,
    handleDeleteHabit,
    handleShowAddHabitForm,
    handleToggleShape,
    handleToggleViewMode,
    setShowAddHabitForm,
    importHabits,
    exportHabits
  };
};
