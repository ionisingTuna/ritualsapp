
import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HabitShape } from '@/types/habit';

interface HabitCheckButtonProps {
  isCompleted: boolean;
  shape: HabitShape;
  onClick: (e: React.MouseEvent) => void;
  habitLabel: string;
}

const HabitCheckButton = ({
  isCompleted,
  shape,
  onClick,
  habitLabel
}: HabitCheckButtonProps) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        "flex-shrink-0 w-9 h-9 flex items-center justify-center transition-all duration-300",
        shape === 'circle' ? "rounded-full" : "rounded-md",
        isCompleted 
          ? "bg-todoist-red shadow-sm" 
          : "border border-todoist-gray/30 hover:border-todoist-gray/60"
      )}
      aria-label={`Mark ${habitLabel} as ${isCompleted ? 'incomplete' : 'complete'}`}
    >
      {isCompleted && <Check size={16} className="text-todoist-white" />}
    </motion.button>
  );
};

export default HabitCheckButton;
