
import React from 'react';
import { HabitShape } from '@/types/habit';
import { Circle, Square } from 'lucide-react';
import { motion } from 'framer-motion';

interface ShapeToggleProps {
  shape: HabitShape;
  onToggle: () => void;
  zenMode: boolean;
}

const ShapeToggle = ({ shape, onToggle, zenMode }: ShapeToggleProps) => {
  return (
    <motion.div 
      className="fixed bottom-8 left-8 flex space-x-2"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
    >
      <motion.button
        onClick={onToggle}
        className="w-10 h-10 rounded-full border shadow-sm flex items-center justify-center transition-all duration-300 bg-todoist-white text-todoist-gray border-todoist-border hover:bg-todoist-off-white"
        whileHover={{ scale: 1.05, boxShadow: "0 0 5px rgba(0, 0, 0, 0.1)" }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle habit shape"
      >
        {shape === 'square' ? (
          <Square size={16} className="opacity-80" />
        ) : (
          <Circle size={16} className="opacity-80" />
        )}
      </motion.button>
    </motion.div>
  );
};

export default ShapeToggle;
