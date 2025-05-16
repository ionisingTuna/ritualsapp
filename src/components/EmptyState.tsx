
import React from 'react';

interface EmptyStateProps {
  zenMode: boolean;
  viewMode: 'grid' | 'history';
}

const EmptyState = ({ zenMode, viewMode }: EmptyStateProps) => {
  if (zenMode) return null;
  
  return (
    <div className="text-center mb-8">
      <p className="text-sm uppercase">No habits added yet</p>
      <p className="text-xs mt-2">
        {viewMode === 'grid' 
          ? 'Add your first habit below' 
          : 'Add a habit to see your history'}
      </p>
    </div>
  );
};

export default EmptyState;
