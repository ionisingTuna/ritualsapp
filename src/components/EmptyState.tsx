
import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  zenMode: boolean;
  viewMode: 'grid' | 'history';
}

const EmptyState = ({ zenMode, viewMode }: EmptyStateProps) => {
  if (zenMode) return null;
  
  return (
    <div className="text-center py-16 px-4">
      <div className="max-w-md mx-auto bg-gray-50 p-8 rounded-lg border shadow-sm">
        <h3 className="text-lg font-medium mb-2">No habits added yet</h3>
        
        <p className="text-sm text-gray-500 mb-6">
          {viewMode === 'grid' 
            ? 'Track your daily habits by adding them below.' 
            : 'Add habits to see your completion history over time.'}
        </p>
        
        {viewMode === 'history' && (
          <div className="flex justify-center">
            <Button 
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => {
                // We'll scroll to the bottom where the habit form is
                window.scrollTo({ 
                  top: document.body.scrollHeight,
                  behavior: 'smooth'
                });
              }}
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add your first habit
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
