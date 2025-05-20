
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
    <div className={`fixed bottom-4 ${zenMode ? 'right-4' : 'right-20'} flex shadow-lg rounded-md overflow-hidden bg-white/80 backdrop-blur-sm border border-gray-200`}>
      <Button
        variant={viewMode === 'grid' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('grid')}
        className={`px-3 py-2 h-auto rounded-none flex items-center gap-2`}
        aria-label="Grid view"
        title="Grid view"
      >
        <Grid2X2 size={16} />
        <span className={`text-xs font-medium ${viewMode === 'grid' ? '' : 'opacity-70'}`}>Grid</span>
      </Button>
      <Button
        variant={viewMode === 'history' ? "default" : "ghost"}
        size="sm"
        onClick={() => onToggle('history')}
        className={`px-3 py-2 h-auto rounded-none flex items-center gap-2`}
        aria-label="History view"
        title="History view"
      >
        <Calendar size={16} />
        <span className={`text-xs font-medium ${viewMode === 'history' ? '' : 'opacity-70'}`}>History</span>
      </Button>
    </div>
  );
};

export default ViewToggle;
