
import React from 'react';

interface ProgressIndicatorProps {
  percentComplete: number;
  streak: number;
  showLabels: boolean;
}

const ProgressIndicator = ({
  percentComplete,
  streak,
  showLabels
}: ProgressIndicatorProps) => {
  return (
    <div className="flex items-center justify-center space-x-8 mb-8">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-2 border-black relative">
          <div 
            className="absolute bottom-0 left-0 right-0 bg-black transition-simple" 
            style={{ height: `${percentComplete}%` }}
          />
          {showLabels && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-sm">{percentComplete}%</span>
            </div>
          )}
        </div>
        {showLabels && (
          <span className="text-xs uppercase mt-2">Today</span>
        )}
      </div>
      
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-2 border-black flex items-center justify-center">
          {showLabels && (
            <span className="font-mono text-lg">{streak}</span>
          )}
        </div>
        {showLabels && (
          <span className="text-xs uppercase mt-2">Streak</span>
        )}
      </div>
    </div>
  );
};

export default ProgressIndicator;
