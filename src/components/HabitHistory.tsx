
import React, { useState } from 'react';
import { Habit } from '@/types/habit';
import { useIsMobile } from '@/hooks/use-mobile';
import { generateDates, getHabitColor } from '@/utils/dateUtils';
import HistoryHeader from './history/HistoryHeader';
import HistoryControls from './history/HistoryControls';
import HistoryTable from './history/HistoryTable';
import { motion } from 'framer-motion';

interface HabitHistoryProps {
  habits: Habit[];
  onToggleHabit: (habitId: string, date: string) => void;
  showLabels: boolean;
}

const HabitHistory: React.FC<HabitHistoryProps> = ({ habits, onToggleHabit, showLabels }) => {
  const [daysToShow, setDaysToShow] = useState(30);
  const [startIndex, setStartIndex] = useState(0);
  const isMobile = useIsMobile();
  
  // Generate dates for the history view
  const dates = generateDates(daysToShow, startIndex, isMobile);
  
  // Handle page navigation
  const handlePrevPage = () => {
    setStartIndex(prev => prev + daysToShow);
  };
  
  const handleNextPage = () => {
    setStartIndex(prev => Math.max(0, prev - daysToShow));
  };

  // Reset to current view
  const handleResetView = () => {
    setStartIndex(0);
  };
  
  // Handle changing the number of days to show
  const handleChangeDaysToShow = (change: number) => {
    setDaysToShow(prev => {
      const newValue = prev + change;
      return Math.min(Math.max(newValue, 7), 90); // Clamp between 7 and 90
    });
  };

  return (
    <motion.div 
      className="w-full max-w-4xl mx-auto mb-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <HistoryHeader>
        <HistoryControls 
          daysToShow={daysToShow} 
          startIndex={startIndex}
          onChangeDaysToShow={handleChangeDaysToShow}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          onResetView={handleResetView}
        />
      </HistoryHeader>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <HistoryTable 
          habits={habits} 
          dates={dates} 
          onToggleHabit={onToggleHabit}
          getHabitColor={getHabitColor}
        />
      </motion.div>
    </motion.div>
  );
};

export default HabitHistory;
