import React, { useState, useEffect, useRef } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';
import { HabitShape } from '@/types/habit';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

import HabitForm from '@/components/HabitForm';
import ZenModeToggle from '@/components/ZenModeToggle';
import ImportExport from '@/components/ImportExport';
import Navigation from '@/components/Navigation';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import ShapeToggle from '@/components/ShapeToggle';
import ViewToggle from '@/components/ViewToggle';
import HabitsDisplay from '@/components/HabitsDisplay';
import KeyboardNavigation from '@/components/KeyboardNavigation';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const { 
    habits, 
    addHabit, 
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
  const habitFormRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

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

  // Handle toggling a habit for a specific date
  const handleToggleHabitForDate = (habitId: string, date: string) => {
    toggleHabitCompletionForDate(habitId, date);
  };

  // Handle deleting a habit
  const handleDeleteHabit = (habitId: string) => {
    deleteHabit(habitId);
  };

  // Handle adding a new habit
  const handleAddHabit = (label: string, target: number, period: 'day' | 'week' | 'month') => {
    addHabit(label, target, period);
    setShowAddHabitForm(false);
  };

  // Handle showing the add habit form - making sure it's visible and scrolled to
  const handleShowAddHabitForm = () => {
    console.log("handleShowAddHabitForm called in Index.tsx");
    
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
      
      // Scroll to form with a slight delay to ensure rendering
      setTimeout(() => {
        if (habitFormRef.current) {
          console.log("Scrolling to habit form");
          habitFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          console.error("Habit form ref not found");
        }
      }, 300);
    }, 10);
  };

  // Handle toggling the habit shape
  const handleToggleShape = () => {
    setHabitShape(prev => prev === 'square' ? 'circle' : 'square');
  };

  // Handle toggling the view mode
  const handleToggleViewMode = (mode: 'grid' | 'history') => {
    setViewMode(mode);
  };

  // Add keyboard shortcut to toggle view mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Press V to toggle view mode
      if (e.key === 'v' || e.key === 'V') {
        setViewMode(prev => prev === 'grid' ? 'history' : 'grid');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-deep-black to-subtle-gray/50 text-foreground flex flex-col items-center justify-center p-5 md:p-8 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.02)_0,transparent_70%)] pointer-events-none"></div>
      
      <h1 className={zenMode ? "sr-only" : "text-xl font-mono uppercase my-8 tracking-wider text-neon-orange/90"}>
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
        viewMode={viewMode}
        onToggleHabit={handleToggleHabit}
        onToggleHabitForDate={handleToggleHabitForDate}
        onDeleteHabit={handleDeleteHabit}
        onSwitchToGridView={() => setViewMode('grid')}
        onShowAddHabitForm={handleShowAddHabitForm}
      />

      {!zenMode && viewMode === 'grid' && (
        <div className="mt-6 mb-16" ref={habitFormRef}>
          {showAddHabitForm || habits.length === 0 ? (
            <HabitForm onAddHabit={handleAddHabit} />
          ) : (
            <div className="text-center">
              <Button 
                onClick={handleShowAddHabitForm}
                variant="outline"
                size="sm"
                className="text-xs text-todoist-red border-todoist-red/50 hover:bg-todoist-red/5"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add new habit
              </Button>
            </div>
          )}
        </div>
      )}

      <ShapeToggle 
        shape={habitShape}
        onToggle={handleToggleShape}
        zenMode={zenMode}
      />

      <ViewToggle 
        viewMode={viewMode}
        onToggle={handleToggleViewMode}
        zenMode={zenMode}
      />

      <ZenModeToggle 
        zenMode={zenMode} 
        onToggle={() => setZenMode(prev => !prev)} 
      />
      
      {!zenMode && (
        <div className="mt-6 mb-24">
          <ImportExport 
            onImport={importHabits} 
            onExport={exportHabits} 
            showLabels={!zenMode}
          />
        </div>
      )}
      
      <KeyboardShortcuts zenMode={zenMode} />
    </div>
  );
};

export default Index;
