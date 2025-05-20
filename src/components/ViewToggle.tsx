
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
    <div className={`fixed bottom-4 ${zenMode ? 'right-4' : 'right-20'} flex shadow-md rounded-full overflow-hidden bg-white border border-gray-200 transition-all duration-200`}>
      <Button
        variant={viewMode === 'grid' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('grid')}
        className={`px-4 py-2 h-auto rounded-full flex items-center gap-2 transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-transparent text-gray-600'}`}
        aria-label="Notes view"
        title="Notes view"
      >
        <Grid2X2 size={16} />
        <span className={`text-xs font-medium`}>Notes</span>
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
