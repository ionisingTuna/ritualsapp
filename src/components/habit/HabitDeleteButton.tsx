
import React from 'react';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface HabitDeleteButtonProps {
  id: string;
  onDelete: (id: string) => void;
  label: string;
}

const HabitDeleteButton = ({ id, onDelete, label }: HabitDeleteButtonProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    console.log(`Delete button clicked for habit: ${label}`);
    onDelete(id);
  };

  return (
    <motion.button 
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="text-todoist-gray hover:text-todoist-red transition-colors p-2 rounded-full z-10 opacity-50 group-hover:opacity-90"
      aria-label={`Delete ${label}`}
    >
      <Trash2 size={16} />
    </motion.button>
  );
};

export default HabitDeleteButton;
