
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitItem from './HabitItem';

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
        <div className="fixed top-4 left-4 bg-white/80 backdrop-blur-sm p-3 border border-black max-w-[250px] max-h-[40vh] overflow-y-auto">
          <h2 className="text-xs uppercase font-bold mb-2">Legend</h2>
          <ul className="space-y-2">
            {habits.map(habit => (
              <li key={habit.id} className="flex items-center gap-2">
                <span 
                  className="block w-3 h-3"
                  style={{backgroundColor: getHabitColor(habit)}}
                />
                <span className="text-xs">{habit.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default HabitGrid;
