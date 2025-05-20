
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
        "w-full transition-all duration-300 ease-in-out border",
        isCompleted ? "bg-gray-50/80 border-gray-100" : "bg-white border-gray-100",
        "shadow-sm hover:shadow-md group"
      )}
    >
      <div className="flex items-center justify-between p-5 relative overflow-hidden">
        {/* Subtle background indicator */}
        {isCompleted && (
          <div 
            className="absolute inset-0 opacity-5" 
            style={{ backgroundColor: habitColor }}
          />
        )}
        
        <div className="flex items-center gap-5 z-10">
          <motion.button
            onClick={onClick}
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
            className={cn(
              "flex-shrink-0 w-10 h-10 flex items-center justify-center transition-all duration-300",
              shape === 'circle' ? "rounded-full" : "rounded-md",
              isCompleted ? "" : "border-2"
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
              "font-medium text-base transition-all duration-300",
              isCompleted ? "line-through text-gray-500" : "text-gray-900"
            )}>
              {habit.label}
            </h3>
            
            {showLabels && (
              <p className={cn(
                "text-sm mt-1.5",
                isCompleted ? "text-gray-400" : "text-gray-500"
              )}>
                {habit.frequency.target}x/{habit.frequency.period}
              </p>
            )}
          </div>
        </div>
        
        <motion.button 
          onClick={onDelete}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-400 hover:text-red-500 transition-colors p-2.5 rounded-full hover:bg-red-50 z-10 opacity-70 group-hover:opacity-100"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </Card>
  );
};

export default HabitItem;
