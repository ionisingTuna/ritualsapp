
import React from 'react';
import { Card } from '@/components/ui/card';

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
    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mb-8">
      <Card className="w-full md:w-1/2 max-w-xs p-4 shadow-sm">
        <div className="text-center mb-2">
          {showLabels && <h3 className="text-sm font-medium uppercase text-gray-500">Today's Progress</h3>}
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden mb-2">
          <div 
            className="h-full bg-primary rounded-full animate-progress transition-all duration-700 ease-out" 
            style={{ width: `${percentComplete}%` }}
          />
        </div>
        <div className="text-center">
          <span className="font-mono text-lg font-semibold">{percentComplete}%</span>
        </div>
      </Card>
      
      <Card className="w-full md:w-1/2 max-w-xs p-4 shadow-sm">
        <div className="text-center mb-2">
          {showLabels && <h3 className="text-sm font-medium uppercase text-gray-500">Current Streak</h3>}
        </div>
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-4 border-primary flex items-center justify-center">
            <span className="font-mono text-2xl font-bold">{streak}</span>
          </div>
        </div>
        <div className="text-center mt-2">
          <span className="text-sm text-gray-500">days</span>
        </div>
      </Card>
    </div>
  );
};

export default ProgressIndicator;
