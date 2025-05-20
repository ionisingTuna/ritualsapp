
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitItem from './HabitItem';
import HabitLegend from './HabitLegend';
import { motion } from 'framer-motion';

interface HabitGridProps {
  habits: Habit[];
  completionStatus: Record<string, boolean>;
  shape: HabitShape;
  showLabels: boolean;
  onToggleHabit: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HabitGrid = ({
  habits,
  completionStatus,
  shape,
  showLabels,
  onToggleHabit,
  onDeleteHabit
}: HabitGridProps) => {
  return (
    <>
      <div className="flex flex-col gap-4 max-w-4xl mx-auto py-4">
        {habits.map((habit, index) => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <HabitItem
              habit={habit}
              isCompleted={completionStatus[habit.id] || false}
              shape={shape}
              showLabels={showLabels}
              onClick={() => onToggleHabit(habit.id)}
              onDelete={() => onDeleteHabit(habit.id)}
            />
          </motion.div>
        ))}
      </div>

      {!showLabels && habits.length > 0 && (
        <HabitLegend habits={habits} />
      )}
    </>
  );
};

export default HabitGrid;
