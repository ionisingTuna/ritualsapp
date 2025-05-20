
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';
import { getHabitColor } from '@/utils/dateUtils';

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
          borderColor: getHabitColor(habit),
          backgroundColor: isCompleted ? 'black' : 'white',
          boxShadow: `inset 0 0 0 4px ${getHabitColor(habit)}`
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
