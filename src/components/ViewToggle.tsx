
import React from 'react';
import { Grid2X2, List } from 'lucide-react';

type ViewMode = 'grid' | 'history';

interface ViewToggleProps {
  viewMode: ViewMode;
  onToggle: (mode: ViewMode) => void;
  zenMode: boolean;
}

const ViewToggle = ({ viewMode, onToggle, zenMode }: ViewToggleProps) => {
  return (
    <div className={`fixed bottom-4 ${zenMode ? 'right-4' : 'right-20'} flex space-x-2`}>
      <button
        onClick={() => onToggle('grid')}
        className={`w-12 h-12 border-2 flex items-center justify-center transition-simple ${
          viewMode === 'grid' ? 'border-black bg-black text-white' : 'border-black'
        }`}
        aria-label="Grid view"
      >
        <Grid2X2 size={16} />
      </button>
      <button
        onClick={() => onToggle('history')}
        className={`w-12 h-12 border-2 flex items-center justify-center transition-simple ${
          viewMode === 'history' ? 'border-black bg-black text-white' : 'border-black'
        }`}
        aria-label="History view"
      >
        <List size={16} />
      </button>
    </div>
  );
};

export default ViewToggle;
