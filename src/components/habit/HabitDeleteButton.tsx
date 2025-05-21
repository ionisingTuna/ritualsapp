
import React from 'react';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface HabitDeleteButtonProps {
  onClick: (e?: React.MouseEvent) => void;  // Made event parameter optional
  habitLabel: string;
}

const HabitDeleteButton = ({ onClick, habitLabel }: HabitDeleteButtonProps) => {
  const handleClick = (e: React.MouseEvent) => {
    // Ensure we stop propagation and prevent default behavior
    e.stopPropagation();
    e.preventDefault();
    
    // Log the delete action
    console.log(`Delete button clicked for habit: ${habitLabel}`);
    
    // Call the passed onClick handler - without passing the event
    onClick();
  };

  return (
    <motion.button 
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="text-todoist-gray hover:text-todoist-red transition-colors p-2 rounded-full z-10 opacity-50 group-hover:opacity-90"
      aria-label={`Delete ${habitLabel}`}
    >
      <Trash2 size={16} />
    </motion.button>
  );
};

export default HabitDeleteButton;
