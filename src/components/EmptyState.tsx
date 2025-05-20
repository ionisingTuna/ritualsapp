
import React from 'react';
import { Plus, Calendar, Grid2X2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  zenMode: boolean;
  viewMode: 'grid' | 'history';
}

const EmptyState = ({ zenMode, viewMode }: EmptyStateProps) => {
  if (zenMode) return null;
  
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
            onClick={() => {
              // Scroll to the bottom where the habit form is
              window.scrollTo({ 
                top: document.body.scrollHeight,
                behavior: 'smooth'
              });
              
              // If in history view, switch to grid view
              if (viewMode === 'history') {
                // Find the gridViewButton in the DOM and click it
                const gridViewButton = document.querySelector('[aria-label="Grid view"]');
                if (gridViewButton instanceof HTMLElement) {
                  gridViewButton.click();
                }
              }
            }}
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
