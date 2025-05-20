
import React from 'react';
import { Habit } from '@/types/habit';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Info } from 'lucide-react';
import { getHabitColor } from '@/utils/dateUtils';
import { motion } from 'framer-motion';

interface HabitLegendProps {
  habits: Habit[];
}

const HabitLegend = ({ habits }: HabitLegendProps) => {
  if (habits.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-6 left-6 bg-deep-black/80 backdrop-blur-sm p-4 rounded-lg border border-neon-orange/20 shadow-sm max-w-[260px] max-h-[50vh] z-20"
    >
      <div className="flex items-center gap-3 mb-3">
        <Info size={16} className="text-neon-orange/70" />
        <h2 className="text-sm uppercase font-semibold text-neon-orange/90">Habit Legend</h2>
      </div>
      <ScrollArea className="pr-3 max-h-[40vh]">
        <ul className="space-y-2.5">
          {habits.map(habit => (
            <motion.li 
              key={habit.id} 
              className="flex items-center gap-3 py-1"
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span 
                className="block w-3 h-3 rounded-full flex-shrink-0" 
                style={{backgroundColor: getHabitColor(habit)}}
              />
              <span className="text-sm text-neon-orange/80 truncate">{habit.label}</span>
            </motion.li>
          ))}
        </ul>
      </ScrollArea>
    </motion.div>
  );
};

export default HabitLegend;
