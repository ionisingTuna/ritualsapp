
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitItem from './HabitItem';
import HabitLegend from './HabitLegend';
import { getHabitColor } from '@/utils/dateUtils';

interface HabitGridProps {
  habits: Habit[];
  completionStatus: Record<string, boolean>;
  shape: HabitShape;
  showLabels: boolean;
  onToggleHabit: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HabitGrid = ({
  habits,
  completionStatus,
  shape,
  showLabels,
  onToggleHabit,
  onDeleteHabit
}: HabitGridProps) => {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 max-w-4xl mx-auto py-8">
        {habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            isCompleted={completionStatus[habit.id] || false}
            shape={shape}
            showLabels={showLabels}
            onClick={() => onToggleHabit(habit.id)}
            onDelete={() => onDeleteHabit(habit.id)}
          />
        ))}
      </div>

      {!showLabels && habits.length > 0 && (
        <HabitLegend 
          habits={habits} 
          getHabitColor={getHabitColor} 
        />
      )}
    </>
  );
};

export default HabitGrid;
