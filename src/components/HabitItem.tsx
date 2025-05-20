
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';
import { getHabitColor } from '@/utils/dateUtils';
import { Trash2, Check } from 'lucide-react';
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
        "w-full transition-all duration-300 ease-in-out border border-gray-100",
        isCompleted ? "bg-gray-50" : "bg-white",
        "shadow-sm hover:shadow-md hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={onClick}
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
            className={cn(
              "flex-shrink-0 w-10 h-10 flex items-center justify-center transition-colors duration-200",
              shape === 'circle' ? "rounded-full" : "rounded-md",
              isCompleted ? "bg-black text-white" : "bg-transparent border-2"
            )}
            style={{
              backgroundColor: isCompleted ? habitColor : 'transparent',
              borderColor: habitColor
            }}
            aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
          >
            {isCompleted && <Check size={18} className="text-white" />}
          </motion.button>
          
          <div className="flex flex-col">
            <h3 className={cn(
              "font-medium text-base transition-all duration-200",
              isCompleted && "line-through text-gray-500"
            )}>
              {habit.label}
            </h3>
            
            {showLabels && (
              <p className="text-sm text-gray-500 mt-1.5">
                {habit.frequency.target}x/{habit.frequency.period}
              </p>
            )}
          </div>
        </div>
        
        <motion.button 
          onClick={onDelete}
          whileHover={{ scale: 1.1, color: '#f43f5e' }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-400 hover:text-red-500 transition-colors p-3 rounded-full hover:bg-red-50"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </Card>
  );
};

export default HabitItem;
