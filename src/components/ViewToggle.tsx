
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
      className={`fixed bottom-6 ${zenMode ? 'right-6' : 'right-24'} flex shadow-lg rounded-full overflow-hidden bg-white border border-gray-200 hover:shadow-xl transition-all duration-300`}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <Button
        variant={viewMode === 'grid' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('grid')}
        className={`px-5 py-2.5 h-auto rounded-full flex items-center gap-2.5 transition-all duration-300 ${
          viewMode === 'grid' 
            ? 'bg-primary text-white shadow-sm' 
            : 'bg-transparent text-gray-600 hover:bg-gray-100'
        }`}
        aria-label="Habits view"
        title="Habits view"
      >
        <Grid2X2 size={16} />
        <span className="text-xs font-medium">Habits</span>
      </Button>
      <Button
        variant={viewMode === 'history' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('history')}
        className={`px-5 py-2.5 h-auto rounded-full flex items-center gap-2.5 transition-all duration-300 ${
          viewMode === 'history' 
            ? 'bg-primary text-white shadow-sm' 
            : 'bg-transparent text-gray-600 hover:bg-gray-100'
        }`}
        aria-label="History view"
        title="History view"
      >
        <Calendar size={16} />
        <span className="text-xs font-medium">History</span>
      </Button>
    </motion.div>
  );
};

export default ViewToggle;
