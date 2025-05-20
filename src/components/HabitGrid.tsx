
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitItem from './HabitItem';
import HabitLegend from './HabitLegend';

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
  // Function to get habit color (duplicated from HabitItem)
  const getHabitColor = (habit: Habit) => {
    if (habit.color) return habit.color;
    
    // Simple hash function to generate consistent colors
    const hashCode = habit.label.split('').reduce(
      (acc, char) => acc + char.charCodeAt(0), 0
    );
    
    // Array of visually distinct colors
    const colors = [
      '#9b87f5', '#7E69AB', '#F97316', '#0EA5E9', 
      '#8B5CF6', '#D946EF', '#33C3F0', '#F2FCE2', 
      '#FEF7CD', '#FEC6A1', '#E5DEFF', '#FFDEE2'
    ];
    
    return colors[hashCode % colors.length];
  };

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
