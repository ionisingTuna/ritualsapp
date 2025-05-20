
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
      className={`fixed bottom-8 ${zenMode ? 'right-28' : 'right-28'} shadow-lg rounded-full overflow-hidden bg-white border border-gray-200`}
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)" }}
      transition={{ delay: 0.2, duration: 0.4 }}
    >
      <div className="flex">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggle('grid')}
          className={`px-4 py-2.5 h-auto rounded-full flex items-center gap-2 transition-all duration-300 ${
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
          variant="ghost"
          size="sm"
          onClick={() => onToggle('history')}
          className={`px-4 py-2.5 h-auto rounded-full flex items-center gap-2 transition-all duration-300 ${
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
      </div>
    </motion.div>
  );
};

export default ViewToggle;
