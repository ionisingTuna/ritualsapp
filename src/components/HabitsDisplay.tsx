
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitGrid from '@/components/HabitGrid';
import ProgressIndicator from '@/components/ProgressIndicator';
import EmptyState from '@/components/EmptyState';

interface HabitsDisplayProps {
  habits: Habit[];
  completionStatus: Record<string, boolean>;
  todayPercent: number;
  currentStreak: number;
  habitShape: HabitShape;
  zenMode: boolean;
  onToggleHabit: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HabitsDisplay = ({
  habits,
  completionStatus,
  todayPercent,
  currentStreak,
  habitShape,
  zenMode,
  onToggleHabit,
  onDeleteHabit
}: HabitsDisplayProps) => {
  return (
    <>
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
            onToggleHabit={onToggleHabit}
            onDeleteHabit={onDeleteHabit}
          />
        </>
      ) : (
        <EmptyState zenMode={zenMode} />
      )}
    </>
  );
};

export default HabitsDisplay;
