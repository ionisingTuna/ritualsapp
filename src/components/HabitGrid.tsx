
import React from 'react';
import { Habit, HabitShape } from '@/types/habit';
import HabitItem from './HabitItem';
import HabitLegend from './HabitLegend';
import { motion, AnimatePresence } from 'framer-motion';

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
      <div className="flex flex-col gap-6 max-w-4xl mx-auto py-8">
        <AnimatePresence>
          {habits.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ 
                duration: 0.3,
                delay: index * 0.05,
                ease: "easeOut"
              }}
              layout
              className="w-full"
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
        </AnimatePresence>
      </div>

      {!showLabels && habits.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <HabitLegend habits={habits} />
        </motion.div>
      )}
    </>
  );
};

export default HabitGrid;
