
import React from 'react';

interface EmptyStateProps {
  zenMode: boolean;
}

const EmptyState = ({ zenMode }: EmptyStateProps) => {
  if (zenMode) return null;
  
  return (
    <div className="text-center mb-8">
      <p className="text-sm uppercase">No habits added yet</p>
      <p className="text-xs mt-2">Add your first habit below</p>
    </div>
  );
};

export default EmptyState;
