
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
      className="fixed top-5 left-5 bg-deep-black/90 backdrop-blur-sm p-3 rounded-lg border border-neon-orange/15 shadow-sm max-w-[240px] max-h-[50vh] z-20"
    >
      <div className="flex items-center gap-2 mb-2">
        <Info size={14} className="text-neon-orange/70" />
        <h2 className="text-xs uppercase font-medium text-neon-orange/80">Habit Legend</h2>
      </div>
      <ScrollArea className="pr-2 max-h-[40vh]">
        <ul className="space-y-2">
          {habits.map(habit => (
            <motion.li 
              key={habit.id} 
              className="flex items-center gap-2.5 py-1"
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span 
                className="block w-2.5 h-2.5 rounded-full flex-shrink-0" 
                style={{backgroundColor: getHabitColor(habit)}}
              />
              <span className="text-xs text-neon-orange/70 truncate">{habit.label}</span>
            </motion.li>
          ))}
        </ul>
      </ScrollArea>
    </motion.div>
  );
};

export default HabitLegend;
