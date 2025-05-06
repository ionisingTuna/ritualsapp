
import React from 'react';
import { cn } from '@/lib/utils';

interface ZenModeToggleProps {
  zenMode: boolean;
  onToggle: () => void;
}

const ZenModeToggle = ({ zenMode, onToggle }: ZenModeToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "fixed bottom-4 right-4 w-12 h-12 border-2 border-black flex items-center justify-center transition-simple",
        zenMode ? "bg-black text-white" : "bg-white text-black"
      )}
      aria-label={zenMode ? 'Disable zen mode' : 'Enable zen mode'}
    >
      <span className="text-xs font-mono">{zenMode ? "ZEN" : "UI"}</span>
    </button>
  );
};

export default ZenModeToggle;
