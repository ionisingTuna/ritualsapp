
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
    <div className="space-y-10">
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <AnimatePresence mode="popLayout">
          {habits.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              transition={{ 
                duration: 0.4,
                delay: index * 0.08,
                ease: [0.25, 0.1, 0.25, 1.0]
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 mb-6"
        >
          <HabitLegend habits={habits} />
        </motion.div>
      )}
    </div>
  );
};

export default HabitGrid;
