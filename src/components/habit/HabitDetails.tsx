
import React from 'react';
import { cn } from '@/lib/utils';
import { Habit } from '@/types/habit';

interface HabitDetailsProps {
  habit: Habit;
  isCompleted: boolean;
  showLabels: boolean;
}

const HabitDetails = ({ habit, isCompleted, showLabels }: HabitDetailsProps) => {
  return (
    <div className="flex flex-col items-start">
      <h3 className={cn(
        "font-medium text-base transition-all duration-300",
        isCompleted ? "line-through text-todoist-gray" : "text-todoist-black"
      )}>
        {habit.label}
      </h3>
      
      {showLabels && (
        <p className={cn(
          "text-xs mt-1",
          isCompleted ? "text-todoist-gray/60" : "text-todoist-gray"
        )}>
          {habit.frequency.target}x/{habit.frequency.period}
        </p>
      )}
    </div>
  );
};

export default HabitDetails;
