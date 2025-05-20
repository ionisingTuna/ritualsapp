
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { cn } from '@/lib/utils';
import { getHabitColor } from '@/utils/dateUtils';
import { Trash2, Check, CheckCircle } from 'lucide-react';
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
  
  // Add explicit debug logging for click events
  const handleToggleClick = (e: React.MouseEvent) => {
    console.log("Toggle button clicked for habit:", habit.label);
    e.stopPropagation(); // Prevent event bubbling
    onClick();
  };
  
  const handleDeleteClick = (e: React.MouseEvent) => {
    console.log("Delete button clicked for habit:", habit.label);
    e.stopPropagation(); // Prevent event bubbling
    onDelete();
  };
  
  return (
    <Card 
      className={cn(
        "w-full transition-all duration-300 ease-in-out",
        isCompleted ? "bg-todoist-off-white border-todoist-border" : "bg-todoist-white border-todoist-border",
        "shadow-sm hover:shadow-md group"
      )}
    >
      <div className="flex items-center justify-between p-4 relative overflow-hidden">
        {/* Subtle background indicator */}
        {isCompleted && (
          <div 
            className="absolute inset-0 opacity-5" 
            style={{ backgroundColor: habitColor }}
          />
        )}
        
        <div className="flex items-center gap-4 z-10">
          <motion.button
            type="button"
            onClick={handleToggleClick}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            className={cn(
              "flex-shrink-0 w-9 h-9 flex items-center justify-center transition-all duration-300",
              shape === 'circle' ? "rounded-full" : "rounded-md",
              isCompleted 
                ? "bg-todoist-red shadow-sm" 
                : "border border-todoist-gray/30 hover:border-todoist-gray/60"
            )}
            aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
          >
            {isCompleted && <Check size={16} className="text-todoist-white" />}
          </motion.button>
          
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
        </div>
        
        <motion.button 
          type="button"
          onClick={handleDeleteClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-todoist-gray hover:text-todoist-red transition-colors p-2 rounded-full z-10 opacity-50 group-hover:opacity-90"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={16} />
        </motion.button>
      </div>
    </Card>
  );
};

export default HabitItem;
