import React, { useState, useEffect } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';
import { useAuth } from '@/context/AuthContext';
import { HabitShape } from '@/types/habit';
import { Link } from 'react-router-dom';

import HabitGrid from '@/components/HabitGrid';
import HabitForm from '@/components/HabitForm';
import ProgressIndicator from '@/components/ProgressIndicator';
import ZenModeToggle from '@/components/ZenModeToggle';
import ImportExport from '@/components/ImportExport';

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
  
  const { signOut, user } = useAuth();

  const [zenMode, setZenMode] = useState<boolean>(false);
  const [habitShape, setHabitShape] = useState<HabitShape>('circle');
  const [completionStatus, setCompletionStatus] = useState<Record<string, boolean>>({});
  const [todayPercent, setTodayPercent] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [today, setToday] = useState<string>(new Date().toDateString());

  // Setup keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'z') {
        setZenMode(prev => !prev);
      } else if (event.key === 's') {
        setHabitShape(prev => prev === 'square' ? 'circle' : 'square');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-4 md:p-8">
      <h1 className={zenMode ? "sr-only" : "text-2xl font-mono uppercase mb-8"}>
        Ritual Grid
      </h1>

      {!zenMode && (
        <div className="absolute top-4 right-4">
          <nav className="flex justify-center">
            <ul className="flex flex-wrap gap-3">
              <li>
                <Link 
                  to="/stats"
                  className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                >
                  Stats
                </Link>
              </li>
              {user && (
                <>
                  <li>
                    <Link 
                      to="/profile"
                      className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/public-profile"
                      className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                    >
                      Public View
                    </Link>
                  </li>
                  <li>
                    <button 
                      onClick={() => signOut()}
                      className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                      aria-label="Sign Out"
                    >
                      Sign Out
                    </button>
                  </li>
                </>
              )}
              {!user && (
                <li>
                  <Link 
                    to="/auth"
                    className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                  >
                    Sign In
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}

      {habits.length > 0 ? (
        <>
          <ProgressIndicator 
            percentComplete={todayPercent} 
            streak={currentStreak}
            showLabels={!zenMode}
          />

          <HabitGrid 
            habits={habits}
            completionStatus={completionStatus}
            shape={habitShape}
            showLabels={!zenMode}
            onToggleHabit={handleToggleHabit}
            onDeleteHabit={handleDeleteHabit}
          />
        </>
      ) : (
        <div className={zenMode ? "sr-only" : "text-center mb-8"}>
          <p className="text-sm uppercase">No habits added yet</p>
          <p className="text-xs mt-2">Add your first habit below</p>
        </div>
      )}

      {!zenMode && (
        <HabitForm onAddHabit={handleAddHabit} />
      )}

      <div className={`fixed bottom-4 ${zenMode ? 'left-4' : 'left-20'} flex space-x-2`}>
        <button
          onClick={() => setHabitShape(prev => prev === 'square' ? 'circle' : 'square')}
          className={`w-12 h-12 border-2 border-black flex items-center justify-center transition-simple ${
            habitShape === 'square' ? '' : 'rounded-full'
          }`}
          aria-label="Toggle habit shape"
        >
          {!zenMode && <span className="text-xs font-mono">
            {habitShape === 'square' ? '□' : '○'}
          </span>}
        </button>
      </div>

      <ZenModeToggle zenMode={zenMode} onToggle={() => setZenMode(prev => !prev)} />
      
      {!zenMode && (
        <>
          <ImportExport 
            onImport={importHabits} 
            onExport={exportHabits} 
            showLabels={!zenMode}
          />
          
          <footer className="fixed bottom-4 w-full text-center text-xs opacity-50">
            Press 'Z' for Zen Mode • Press 'S' to change shape
          </footer>
        </>
      )}
    </div>
  );
};

export default Index;
