
import React, { useEffect } from 'react';
import { useHabitStore } from '@/hooks/useHabitStore';
import { useHabitDisplay } from '@/hooks/useHabitDisplay';
import { useIsMobile } from '@/hooks/use-mobile';

import ZenModeToggle from '@/components/ZenModeToggle';
import Navigation from '@/components/Navigation';
import KeyboardNavigation from '@/components/KeyboardNavigation';
import HabitsDisplay from '@/components/HabitsDisplay';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import ShapeToggle from '@/components/ShapeToggle';
import ViewToggle from '@/components/ViewToggle';
import HabitFormContainer from '@/components/HabitFormContainer';

const Index = () => {
  const { addHabit } = useHabitStore();
  const {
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
  } = useHabitDisplay();
  
  const isMobile = useIsMobile();

  // Add keyboard shortcut to toggle view mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Press V to toggle view mode
      if (e.key === 'v' || e.key === 'V') {
        handleToggleViewMode(viewMode === 'grid' ? 'history' : 'grid');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, handleToggleViewMode]);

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
        onSwitchToGridView={() => handleToggleViewMode('grid')}
        onShowAddHabitForm={handleShowAddHabitForm}
      />

      {viewMode === 'grid' && (
        <HabitFormContainer
          showAddHabitForm={showAddHabitForm}
          onShowAddHabitForm={handleShowAddHabitForm}
          onHideAddHabitForm={() => setShowAddHabitForm(false)}
          zenMode={zenMode}
        />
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
      
      <KeyboardShortcuts zenMode={zenMode} />
    </div>
  );
};

export default Index;
