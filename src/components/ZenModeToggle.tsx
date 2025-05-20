
import React from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface ZenModeToggleProps {
  zenMode: boolean;
  onToggle: () => void;
}

const ZenModeToggle = ({ zenMode, onToggle }: ZenModeToggleProps) => {
  return (
    <motion.button
      onClick={onToggle}
      className={cn(
        "fixed bottom-8 right-8 w-10 h-10 rounded-full border shadow-sm flex items-center justify-center transition-all duration-300",
        zenMode 
          ? "bg-todoist-red text-todoist-white border-todoist-red-light hover:bg-todoist-red-light" 
          : "bg-todoist-white text-todoist-gray border-todoist-border hover:bg-todoist-off-white"
      )}
      whileHover={{ scale: 1.05, boxShadow: "0 0 5px rgba(0, 0, 0, 0.1)" }}
      whileTap={{ scale: 0.95 }}
      aria-label={zenMode ? 'Disable zen mode' : 'Enable zen mode'}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {zenMode ? (
        <Eye size={16} className="opacity-90" />
      ) : (
        <EyeOff size={16} className="opacity-80" />
      )}
    </motion.button>
  );
};

export default ZenModeToggle;
