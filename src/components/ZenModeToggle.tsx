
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
        "fixed bottom-8 right-8 w-12 h-12 rounded-full border shadow-sm flex items-center justify-center transition-all duration-300",
        zenMode 
          ? "bg-neon-orange/80 text-deep-black border-neon-orange/50 hover:bg-deep-black hover:text-neon-orange/90" 
          : "bg-deep-black text-neon-orange/90 border-neon-orange/40 hover:bg-neon-orange/10"
      )}
      whileHover={{ scale: 1.05, boxShadow: "0 0 8px rgba(255, 140, 90, 0.3)" }}
      whileTap={{ scale: 0.95 }}
      aria-label={zenMode ? 'Disable zen mode' : 'Enable zen mode'}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {zenMode ? (
        <Eye size={18} className="opacity-90" />
      ) : (
        <EyeOff size={18} className="opacity-90" />
      )}
    </motion.button>
  );
};

export default ZenModeToggle;
