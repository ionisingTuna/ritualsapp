
import React, { useState, useEffect } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';
import { HabitShape } from '@/types/habit';

import HabitForm from '@/components/HabitForm';
import ZenModeToggle from '@/components/ZenModeToggle';
import ImportExport from '@/components/ImportExport';
import Navigation from '@/components/Navigation';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import ShapeToggle from '@/components/ShapeToggle';
import HabitsDisplay from '@/components/HabitsDisplay';
import KeyboardNavigation from '@/components/KeyboardNavigation';

const Index = () => {
  const { 
    habits, 
    addHabit, 
    toggleHabitCompletion, 
    deleteHabit, 
    getHabitStatus,
    importHabits,
    exportHabits,
    streak,
  } = useHabitStore();

  const [zenMode, setZenMode] = useState<boolean>(false);
  const [habitShape, setHabitShape] = useState<HabitShape>('circle');
  const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});
  const [todayPercent, setTodayPercent] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [today, setToday] = useState<string>(new Date().toDateString());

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

  // Handle toggling a habit
  const handleToggleHabit = (habitId: string) => {
    toggleHabitCompletion(habitId);
  };

  // Handle deleting a habit
  const handleDeleteHabit = (habitId: string) => {
    deleteHabit(habitId);
  };

  // Handle adding a new habit
  const handleAddHabit = (label: string, target: number, period: 'day' | 'week' | 'month') => {
    addHabit(label, target, period);
  };

  // Handle toggling the habit shape
  const handleToggleShape = () => {
    setHabitShape(prev => prev === 'square' ? 'circle' : 'square');
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-4 md:p-8">
      <h1 className={zenMode ? "sr-only" : "text-2xl font-mono uppercase mb-8"}>
        Ritual Grid
      </h1>

      <Navigation zenMode={zenMode} />
      
      <KeyboardNavigation 
        setZenMode={setZenMode} 
        setHabitShape={setHabitShape} 
      />

      <HabitsDisplay 
        habits={habits}
        completionStatus={completionStatus}
        todayPercent={todayPercent}
        currentStreak={currentStreak}
        habitShape={habitShape}
        zenMode={zenMode}
        onToggleHabit={handleToggleHabit}
        onDeleteHabit={handleDeleteHabit}
      />

      {!zenMode && (
        <HabitForm onAddHabit={handleAddHabit} />
      )}

      <ShapeToggle 
        shape={habitShape}
        onToggle={handleToggleShape}
        zenMode={zenMode}
      />

      <ZenModeToggle 
        zenMode={zenMode} 
        onToggle={() => setZenMode(prev => !prev)} 
      />
      
      {!zenMode && (
        <ImportExport 
          onImport={importHabits} 
          onExport={exportHabits} 
          showLabels={!zenMode}
        />
      )}
      
      <KeyboardShortcuts zenMode={zenMode} />
    </div>
  );
};

export default Index;
