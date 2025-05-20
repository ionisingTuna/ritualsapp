
import React from 'react';
import { HabitShape } from '@/types/habit';

interface ShapeToggleProps {
  shape: HabitShape;
  onToggle: () => void;
  zenMode: boolean;
}

const ShapeToggle = ({ shape, onToggle, zenMode }: ShapeToggleProps) => {
  return (
    <div className={`fixed bottom-8 ${zenMode ? 'left-8' : 'left-24'} flex space-x-2`}>
      <button
        onClick={onToggle}
        className={`w-14 h-14 border-2 border-black flex items-center justify-center transition-simple shadow-md hover:shadow-lg ${
          shape === 'square' ? '' : 'rounded-full'
        }`}
        aria-label="Toggle habit shape"
      >
        {!zenMode && <span className="text-sm font-mono">
          {shape === 'square' ? '□' : '○'}
        </span>}
      </button>
    </div>
  );
};

export default ShapeToggle;
