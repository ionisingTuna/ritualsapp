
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
  onToggleHabit: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HabitItem = ({
  habit,
  isCompleted,
  shape,
  showLabels,
  onToggleHabit,
  onDeleteHabit
}: HabitItemProps) => {
  const habitColor = getHabitColor(habit);
  
  return (
    <HabitCard isCompleted={isCompleted} backgroundColor={habitColor}>
      <div className="flex items-center gap-4 z-10">
        <HabitCheckButton 
          id={habit.id}
          isCompleted={isCompleted}
          shape={shape}
          onToggle={onToggleHabit}
          label={habit.label}
        />
        
        <HabitDetails
          habit={habit}
          isCompleted={isCompleted}
          showLabels={showLabels}
        />
      </div>
      
      <HabitDeleteButton 
        id={habit.id}
        onDelete={onDeleteHabit}
        label={habit.label}
      />
    </HabitCard>
  );
};

export default HabitItem;
