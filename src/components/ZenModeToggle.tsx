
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
        "fixed bottom-8 right-8 w-14 h-14 border-2 border-black flex items-center justify-center transition-simple shadow-md hover:shadow-lg",
        zenMode ? "bg-black text-white" : "bg-white text-black"
      )}
      aria-label={zenMode ? 'Disable zen mode' : 'Enable zen mode'}
    >
      <span className="text-xs font-mono">{zenMode ? "ZEN" : "UI"}</span>
    </button>
  );
};

export default ZenModeToggle;
