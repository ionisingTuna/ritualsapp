
import React from 'react';
import { HabitShape } from '@/types/habit';

interface ShapeToggleProps {
  shape: HabitShape;
  onToggle: () => void;
  zenMode: boolean;
}

const ShapeToggle = ({ shape, onToggle, zenMode }: ShapeToggleProps) => {
  return (
    <div className={`fixed bottom-4 ${zenMode ? 'left-4' : 'left-20'} flex space-x-2`}>
      <button
        onClick={onToggle}
        className={`w-12 h-12 border-2 border-black flex items-center justify-center transition-simple ${
          shape === 'square' ? '' : 'rounded-full'
        }`}
        aria-label="Toggle habit shape"
      >
        {!zenMode && <span className="text-xs font-mono">
          {shape === 'square' ? '□' : '○'}
        </span>}
      </button>
    </div>
  );
};

export default ShapeToggle;
