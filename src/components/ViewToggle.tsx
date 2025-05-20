
import React from 'react';
import { Grid2X2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

type ViewMode = 'grid' | 'history';

interface ViewToggleProps {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
  zenMode: boolean;
}

const ViewToggle = ({ viewMode, onToggle, zenMode }: ViewToggleProps) => {
  return (
    <motion.div 
      className="fixed bottom-8 right-28 shadow-sm rounded-full overflow-hidden bg-deep-black border border-neon-orange/40"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{ boxShadow: "0 0 8px rgba(255, 140, 90, 0.3)" }}
      transition={{ delay: 0.2, duration: 0.4 }}
    >
      <div className="flex">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggle('grid')}
          className={`px-3 py-2 h-8 rounded-full flex items-center gap-1.5 transition-all duration-300 ${
            viewMode === 'grid' 
              ? 'bg-neon-orange/80 text-deep-black' 
              : 'bg-transparent text-neon-orange/80 hover:bg-neon-orange/10'
          }`}
          aria-label="Habits view"
          title="Habits view"
        >
          <Grid2X2 size={14} />
          <span className="text-xs font-medium">Habits</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggle('history')}
          className={`px-3 py-2 h-8 rounded-full flex items-center gap-1.5 transition-all duration-300 ${
            viewMode === 'history' 
              ? 'bg-neon-orange/80 text-deep-black' 
              : 'bg-transparent text-neon-orange/80 hover:bg-neon-orange/10'
          }`}
          aria-label="History view"
          title="History view"
        >
          <Calendar size={14} />
          <span className="text-xs font-medium">History</span>
        </Button>
      </div>
    </motion.div>
  );
};

export default ViewToggle;
