
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitGrid from '@/components/HabitGrid';
import HabitHistory from '@/components/HabitHistory';
import ProgressIndicator from '@/components/ProgressIndicator';
import EmptyState from '@/components/EmptyState';

interface HabitsDisplayProps {
  habits: Habit[];
  completionStatus: Record<string, boolean>;
  todayPercent: number;
  currentStreak: number;
  habitShape: HabitShape;
  zenMode: boolean;
  viewMode: 'grid' | 'history';
  onToggleHabit: (habitId: string) => void;
  onToggleHabitForDate: (habitId: string, date: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HabitsDisplay = ({
  habits,
  completionStatus,
  todayPercent,
  currentStreak,
  habitShape,
  zenMode,
  viewMode,
  onToggleHabit,
  onToggleHabitForDate,
  onDeleteHabit
}: HabitsDisplayProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {habits.length > 0 ? (
        <>
          <ProgressIndicator 
            percentComplete={todayPercent} 
            streak={currentStreak}
            showLabels={!zenMode}
          />

          <div className={`mt-8 ${viewMode === 'history' ? 'pb-20' : ''}`}>
            {viewMode === 'grid' ? (
              <HabitGrid 
                habits={habits}
                completionStatus={completionStatus}
                shape={habitShape}
                showLabels={!zenMode}
                onToggleHabit={onToggleHabit}
                onDeleteHabit={onDeleteHabit}
              />
            ) : (
              <HabitHistory 
                habits={habits}
                onToggleHabit={onToggleHabitForDate}
                showLabels={!zenMode}
              />
            )}
          </div>
        </>
      ) : (
        <EmptyState zenMode={zenMode} viewMode={viewMode} />
      )}
    </div>
  );
};

export default HabitsDisplay;
