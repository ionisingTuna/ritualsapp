
import React, { useEffect } from 'react';
import { Plus, Calendar, Grid2X2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  zenMode: boolean;
  viewMode: 'grid' | 'history';
  onAddHabit?: () => void;
  onSwitchToGridView?: () => void;
}

const EmptyState = ({ zenMode, viewMode, onAddHabit, onSwitchToGridView }: EmptyStateProps) => {
  if (zenMode) return null;
  
  const handleClick = () => {
    console.log("EmptyState handleClick called");
    
    // First switch to grid view if needed
    if (viewMode === 'history' && onSwitchToGridView) {
      console.log("Switching to grid view from EmptyState");
      onSwitchToGridView();
    }
    
    // Then trigger add habit action
    if (onAddHabit) {
      console.log("Calling onAddHabit from EmptyState with", onAddHabit);
      // Force this to run in the next event loop to ensure view changes have been applied
      setTimeout(() => {
        onAddHabit();
      }, 0);
    } else {
      console.error("onAddHabit function not provided to EmptyState");
    }
  };
  
  return (
    <div className="text-center py-16 px-4">
      <div className="max-w-md mx-auto bg-todoist-off-white p-8 rounded-lg border border-todoist-border shadow-sm">
        <div className="mb-6 flex justify-center">
          {viewMode === 'grid' ? (
            <Grid2X2 size={40} className="text-todoist-gray" />
          ) : (
            <Calendar size={40} className="text-todoist-gray" />
          )}
        </div>
        
        <h3 className="text-lg font-medium mb-2 text-todoist-gray-dark">No habits tracked yet</h3>
        
        <p className="text-sm text-todoist-gray mb-6">
          {viewMode === 'grid' 
            ? 'Start tracking your daily habits by adding them below.' 
            : 'Add habits to visualize your progress over time.'}
        </p>
        
        <div className="flex justify-center">
          <Button 
            variant="outline"
            size="sm"
            className="text-xs text-todoist-red border-todoist-red/50 hover:bg-todoist-red/5"
            onClick={handleClick}
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            Add your first habit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
