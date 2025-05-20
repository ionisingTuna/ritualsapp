
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HistoryControlsProps {
  daysToShow: number;
  startIndex: number;
  onChangeDaysToShow: (change: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  onResetView: () => void;
}

const HistoryControls = ({
  daysToShow,
  startIndex,
  onChangeDaysToShow,
  onPrevPage,
  onNextPage,
  onResetView
}: HistoryControlsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-4 mt-4 md:mt-0">
      <div className="flex items-center gap-2 p-1.5 border rounded-md bg-gray-50">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onChangeDaysToShow(-7)}
          className="h-7 px-2 text-xs"
          disabled={daysToShow <= 7}
        >
          -7
        </Button>
        <span className="text-xs font-medium px-1 min-w-[3rem] text-center">{daysToShow} days</span>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onChangeDaysToShow(7)}
          className="h-7 px-2 text-xs"
          disabled={daysToShow >= 90}
        >
          +7
        </Button>
      </div>

      <div className="flex items-center gap-2 border rounded-md p-1 bg-gray-50">
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 w-7 p-0" 
          onClick={onPrevPage}
          disabled={startIndex >= 365}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        {startIndex > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-xs" 
            onClick={onResetView}
          >
            Today
          </Button>
        )}
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 w-7 p-0" 
          onClick={onNextPage}
          disabled={startIndex === 0}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default HistoryControls;
