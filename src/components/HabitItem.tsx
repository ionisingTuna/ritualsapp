
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';
import { getHabitColor } from '@/utils/dateUtils';
import { Trash2, CheckCircle2, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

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
        "w-full transition-all duration-300 ease-in-out note-card",
        isCompleted && "bg-gray-50"
      )}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <motion.button
            onClick={onClick}
            whileTap={{ scale: 0.9 }}
            className={cn(
              "flex-shrink-0 w-7 h-7 flex items-center justify-center transition-colors duration-200",
              shape === 'circle' ? "rounded-full" : "rounded-md",
              isCompleted ? "bg-black text-white" : "bg-transparent border-2"
            )}
            style={{
              backgroundColor: isCompleted ? habitColor : 'transparent',
              borderColor: habitColor
            }}
            aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
          >
            {isCompleted && <Check size={16} />}
          </motion.button>
          
          <div className="flex flex-col">
            <h3 className={cn(
              "font-medium text-base transition-all duration-200",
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
        
        <motion.button 
          onClick={onDelete}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-400 hover:text-red-500 transition-colors p-2"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </Card>
  );
};

export default HabitItem;
