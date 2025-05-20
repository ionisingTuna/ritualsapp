
import React from 'react';
import { Habit } from '@/types/habit';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Info } from 'lucide-react';

interface HabitLegendProps {
  habits: Habit[];
  getHabitColor: (habit: Habit) => string;
}

const HabitLegend = ({ habits, getHabitColor }: HabitLegendProps) => {
  if (habits.length === 0) return null;

  return (
    <div className="fixed top-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg border border-gray-200 shadow-md max-w-[250px] max-h-[50vh] z-20">
      <div className="flex items-center gap-2 mb-2">
        <Info size={14} className="text-gray-500" />
        <h2 className="text-xs uppercase font-semibold">Habit Legend</h2>
      </div>
      <ScrollArea className="pr-2 max-h-[40vh]">
        <ul className="space-y-2">
          {habits.map(habit => (
            <li key={habit.id} className="flex items-center gap-2 py-1">
              <span 
                className="block w-3 h-3 rounded-full flex-shrink-0" 
                style={{backgroundColor: getHabitColor(habit)}}
              />
              <span className="text-xs truncate">{habit.label}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default HabitLegend;
