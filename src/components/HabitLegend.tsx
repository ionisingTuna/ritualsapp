
import React from 'react';
import { Habit } from '@/types/habit';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Info } from 'lucide-react';
import { getHabitColor } from '@/utils/dateUtils';

interface HabitLegendProps {
  habits: Habit[];
}

const HabitLegend = ({ habits }: HabitLegendProps) => {
  if (habits.length === 0) return null;

  return (
    <div className="fixed top-6 left-6 bg-deep-black/90 backdrop-blur-sm p-4 rounded-lg border border-neon-orange/30 shadow-lg max-w-[280px] max-h-[50vh] z-20">
      <div className="flex items-center gap-3 mb-3">
        <Info size={16} className="text-neon-orange/70" />
        <h2 className="text-sm uppercase font-semibold text-neon-orange">Habit Legend</h2>
      </div>
      <ScrollArea className="pr-3 max-h-[40vh]">
        <ul className="space-y-3">
          {habits.map(habit => (
            <li key={habit.id} className="flex items-center gap-3 py-1.5">
              <span 
                className="block w-4 h-4 rounded-full flex-shrink-0" 
                style={{backgroundColor: getHabitColor(habit)}}
              />
              <span className="text-sm text-neon-orange/80 truncate">{habit.label}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default HabitLegend;
