
import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface HabitCardProps {
  isCompleted: boolean;
  backgroundColor?: string;
  children: ReactNode;
}

const HabitCard = ({
  isCompleted,
  backgroundColor,
  children
}: HabitCardProps) => {
  return (
    <Card 
      className={cn(
        "w-full transition-all duration-300 ease-in-out",
        isCompleted ? "bg-todoist-off-white border-todoist-border" : "bg-todoist-white border-todoist-border",
        "shadow-sm hover:shadow-md group"
      )}
    >
      <div className="flex items-center justify-between p-4 relative overflow-hidden">
        {/* Subtle background indicator */}
        {isCompleted && backgroundColor && (
          <div 
            className="absolute inset-0 opacity-5" 
            style={{ backgroundColor }}
          />
        )}
        
        {children}
      </div>
    </Card>
  );
};

export default HabitCard;
