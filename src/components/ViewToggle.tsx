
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
    <div className={`fixed bottom-4 ${zenMode ? 'right-4' : 'right-20'} flex space-x-2 shadow-md rounded-md overflow-hidden`}>
      <Button
        variant={viewMode === 'grid' ? "default" : "outline"}
        size="icon"
        onClick={() => onToggle('grid')}
        className={`h-10 w-10 rounded-none`}
        aria-label="Grid view"
        title="Grid view"
      >
        <Grid2X2 size={18} />
      </Button>
      <Button
        variant={viewMode === 'history' ? "default" : "outline"}
        size="icon"
        onClick={() => onToggle('history')}
        className={`h-10 w-10 rounded-none`}
        aria-label="History view"
        title="History view"
      >
        <Calendar size={18} />
      </Button>
    </div>
  );
};

export default ViewToggle;
