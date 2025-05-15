
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';

interface HabitItemProps {
  habit: Habit;
  isCompleted: boolean;
  shape: HabitShape;
  showLabels: boolean;
  onClick: () => void;
  onDelete: () => void;
}

const HabitItem = ({
  habit,
  isCompleted,
  shape,
  showLabels,
  onClick,
  onDelete
}: HabitItemProps) => {
  // Use habit color or generate a color based on the label
  const getHabitColor = () => {
    if (habit.color) return habit.color;
    
    // Simple hash function to generate consistent colors for the same label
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
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={onClick}
        className={cn(
          "w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border-2 border-black transition-simple focus:outline-none",
          shape === 'square' ? "aspect-square" : "rounded-full",
          isCompleted ? "bg-black" : showLabels ? "bg-white" : `bg-white`
        )}
        style={!showLabels ? {
          borderColor: getHabitColor(),
          backgroundColor: isCompleted ? 'black' : 'white',
          boxShadow: `inset 0 0 0 4px ${getHabitColor()}`
        } : undefined}
        aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
      >
        {showLabels ? (
          <span 
            className={cn(
              "font-mono text-xs uppercase tracking-tight",
              isCompleted ? "text-white" : "text-black"
            )}
          >
            {habit.label.substring(0, 12)}
          </span>
        ) : (
          <span 
            className={cn(
              "font-mono text-xs uppercase tracking-tight",
              isCompleted ? "text-white" : "text-black"
            )}
          >
            {habit.label.substring(0, 2)}
          </span>
        )}
      </button>

      {showLabels && (
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase">
            {habit.frequency.target}x/{habit.frequency.period}
          </span>
          <button 
            onClick={onDelete}
            className="text-xs mt-1 opacity-50 hover:opacity-100 transition-simple"
            aria-label={`Delete ${habit.label}`}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default HabitItem;
