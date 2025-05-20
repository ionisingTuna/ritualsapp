
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import { getHabitColor } from '@/utils/dateUtils';
import HabitCheckButton from './habit/HabitCheckButton';
import HabitDeleteButton from './habit/HabitDeleteButton';
import HabitDetails from './habit/HabitDetails';
import HabitCard from './habit/HabitCard';

interface HabitItemProps {
  habit: Habit;
  isCompleted: boolean;
  shape: HabitShape;
  showLabels: boolean;
  onClick: () => void;
  onDelete: () => void;
}

const HabitItem = ({
  habit,
  isCompleted,
  shape,
  showLabels,
  onClick,
  onDelete
}: HabitItemProps) => {
  const habitColor = getHabitColor(habit);
  
  // Add explicit debug logging for click events
  const handleToggleClick = (e: React.MouseEvent) => {
    console.log("Toggle button clicked for habit:", habit.label);
    e.stopPropagation(); // Prevent event bubbling
    onClick();
  };
  
  const handleDeleteClick = (e: React.MouseEvent) => {
    console.log("Delete button clicked for habit:", habit.label);
    e.stopPropagation(); // Prevent event bubbling
    onDelete();
  };
  
  return (
    <HabitCard isCompleted={isCompleted} backgroundColor={habitColor}>
      <div className="flex items-center gap-4 z-10">
        <HabitCheckButton 
          isCompleted={isCompleted}
          shape={shape}
          onClick={handleToggleClick}
          habitLabel={habit.label}
        />
        
        <HabitDetails
          habit={habit}
          isCompleted={isCompleted}
          showLabels={showLabels}
        />
      </div>
      
      <HabitDeleteButton 
        onClick={handleDeleteClick}
        habitLabel={habit.label}
      />
    </HabitCard>
  );
};

export default HabitItem;
