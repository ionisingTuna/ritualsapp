
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';
import { getHabitColor } from '@/utils/dateUtils';
import { Trash2, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/card';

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
  const habitColor = getHabitColor(habit);
  
  return (
    <Card 
      className={cn(
        "w-full transition-all duration-200 note-card",
        isCompleted && "bg-gray-50"
      )}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onClick}
            className={cn(
              "flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-md transition-colors duration-200",
              isCompleted ? "bg-black text-white" : "bg-transparent border"
            )}
            style={{
              backgroundColor: isCompleted ? habitColor : 'transparent',
              borderColor: habitColor,
              borderWidth: '1.5px'
            }}
            aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
          >
            {isCompleted && <CheckCircle2 size={16} />}
          </button>
          
          <div className="flex flex-col">
            <h3 className={cn(
              "font-medium text-base",
              isCompleted && "line-through text-gray-500"
            )}>
              {habit.label}
            </h3>
            
            {showLabels && (
              <p className="text-xs text-gray-500 mt-1">
                {habit.frequency.target}x/{habit.frequency.period}
              </p>
            )}
          </div>
        </div>
        
        <button 
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500 transition-colors"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </Card>
  );
};

export default HabitItem;
