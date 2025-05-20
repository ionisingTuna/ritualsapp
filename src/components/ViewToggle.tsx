
import React from 'react';
import { Grid2X2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ViewMode = 'grid' | 'history';

interface ViewToggleProps {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
  zenMode: boolean;
}

const ViewToggle = ({ viewMode, onToggle, zenMode }: ViewToggleProps) => {
  return (
    <div className={`fixed bottom-6 ${zenMode ? 'right-6' : 'right-20'} flex shadow-lg rounded-full overflow-hidden bg-white border border-gray-200 transition-all duration-300 hover:shadow-xl`}>
      <Button
        variant={viewMode === 'grid' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('grid')}
        className={`px-4 py-2 h-auto rounded-full flex items-center gap-2 transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-transparent text-gray-600'}`}
        aria-label="Habits view"
        title="Habits view"
      >
        <Grid2X2 size={16} />
        <span className={`text-xs font-medium`}>Habits</span>
      </Button>
      <Button
        variant={viewMode === 'history' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('history')}
        className={`px-4 py-2 h-auto rounded-full flex items-center gap-2 transition-colors ${viewMode === 'history' ? 'bg-primary text-white' : 'bg-transparent text-gray-600'}`}
        aria-label="History view"
        title="History view"
      >
        <Calendar size={16} />
        <span className={`text-xs font-medium`}>History</span>
      </Button>
    </div>
  );
};

export default ViewToggle;
