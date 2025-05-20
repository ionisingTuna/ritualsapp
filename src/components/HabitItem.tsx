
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
        "w-full transition-all duration-300 ease-in-out",
        isCompleted ? "bg-deep-black/70 border-neon-orange/30" : "bg-deep-black/90 border-neon-orange/15",
        "shadow-sm hover:shadow-md group hover:border-neon-orange/50"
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
            whileHover={{ scale: 1.05, boxShadow: "0 0 5px rgba(255, 140, 90, 0.3)" }}
            className={cn(
              "flex-shrink-0 w-10 h-10 flex items-center justify-center transition-all duration-300",
              shape === 'circle' ? "rounded-full" : "rounded-md",
              isCompleted 
                ? "bg-neon-orange/90 shadow-sm" 
                : "border border-neon-orange/50 hover:border-neon-orange/80"
            )}
            aria-label={`Mark ${habit.label} as ${isCompleted ? 'incomplete' : 'complete'}`}
          >
            {isCompleted && <Check size={18} className="text-deep-black" />}
          </motion.button>
          
          <div className="flex flex-col">
            <h3 className={cn(
              "font-medium text-base transition-all duration-300",
              isCompleted ? "line-through text-neon-orange/70" : "text-neon-orange/90"
            )}>
              {habit.label}
            </h3>
            
            {showLabels && (
              <p className={cn(
                "text-sm mt-1",
                isCompleted ? "text-neon-orange/40" : "text-neon-orange/60"
              )}>
                {habit.frequency.target}x/{habit.frequency.period}
              </p>
            )}
          </div>
        </div>
        
        <motion.button 
          onClick={onDelete}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 140, 90, 0.15)' }}
          whileTap={{ scale: 0.9 }}
          className="text-neon-orange/50 hover:text-neon-orange/80 transition-colors p-2 rounded-full z-10 opacity-50 group-hover:opacity-90"
          aria-label={`Delete ${habit.label}`}
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </Card>
  );
};

export default HabitItem;
