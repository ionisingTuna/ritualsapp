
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
      className={`fixed bottom-8 ${zenMode ? 'left-8' : 'left-8'} flex space-x-2`}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
    >
      <motion.button
        onClick={onToggle}
        className={`w-14 h-14 rounded-full border shadow-lg flex items-center justify-center transition-all duration-300 bg-deep-black text-neon-orange border-neon-orange/70 hover:bg-neon-orange hover:text-deep-black`}
        whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(255, 140, 90, 0.5)" }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle habit shape"
      >
        {shape === 'square' ? (
          <Square size={20} className="opacity-90" />
        ) : (
          <Circle size={20} className="opacity-90" />
        )}
      </motion.button>
    </motion.div>
  );
};

export default ShapeToggle;
