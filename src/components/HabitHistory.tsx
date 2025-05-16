
import React, { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Habit } from '@/types/habit';
import { format, subDays, parseISO } from 'date-fns';
import { useIsMobile } from '@/hooks/use-mobile';

interface HabitHistoryProps {
  habits: Habit[];
  onToggleHabit: (habitId: string, date: string) => void;
  showLabels: boolean;
}

const HabitHistory: React.FC<HabitHistoryProps> = ({ habits, onToggleHabit, showLabels }) => {
  const [daysToShow, setDaysToShow] = useState(30);
  const isMobile = useIsMobile();
  
  // Generate dates for the last N days
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < daysToShow; i++) {
      const date = subDays(new Date(), i);
      dates.push({
        date: date,
        dateString: format(date, 'yyyy-MM-dd'),
        display: format(date, isMobile ? 'MM/dd' : 'MMM dd')
      });
    }
    return dates;
  };

  const dates = generateDates();
  
  // Function to get habit color
  const getHabitColor = (habit: Habit) => {
    if (habit.color) return habit.color;
    
    // Simple hash function to generate consistent colors
    const hashCode = habit.label.split('').reduce(
      (acc, char) => acc + char.charCodeAt(0), 0
    );
    
    // Array of visually distinct colors
    const colors = [
      '#9b87f5', '#7E69AB', '#F97316', '#0EA5E9', 
      '#8B5CF6', '#D946EF', '#33C3F0', '#F2FCE2', 
      '#FEF7CD', '#FEC6A1', '#E5DEFF', '#FFDEE2'
    ];
    
    return colors[hashCode % colors.length];
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <h2 className="text-lg font-semibold mb-4">Habit History</h2>
      
      <div className="flex items-center gap-2 mb-4">
        <button 
          onClick={() => setDaysToShow(prev => Math.max(7, prev - 7))}
          className="px-3 py-1 bg-gray-200 rounded text-sm"
        >
          Less
        </button>
        <span className="text-xs">{daysToShow} days</span>
        <button 
          onClick={() => setDaysToShow(prev => Math.min(90, prev + 7))}
          className="px-3 py-1 bg-gray-200 rounded text-sm"
        >
          More
        </button>
      </div>

      <ScrollArea className="w-full" orientation="horizontal">
        <div className="min-w-[640px]">
          {/* Header row with dates */}
          <div className="flex border-b pb-2 mb-2">
            <div className="min-w-[120px] md:min-w-[180px] p-2 font-mono text-xs">Habit</div>
            {dates.map((date, index) => (
              <div 
                key={date.dateString} 
                className={`min-w-[34px] text-center text-xs ${index === 0 ? 'font-bold' : ''}`}
              >
                {date.display}
              </div>
            ))}
          </div>
          
          {/* Habits rows */}
          {habits.map(habit => (
            <div key={habit.id} className="flex border-b pb-2 mb-2 hover:bg-gray-50">
              <div 
                className="min-w-[120px] md:min-w-[180px] p-2 font-mono text-xs flex items-center gap-2"
              >
                <span 
                  className="block w-3 h-3 rounded-full" 
                  style={{backgroundColor: getHabitColor(habit)}}
                />
                <span className="truncate">{habit.label}</span>
              </div>
              
              {dates.map(date => {
                const isCompleted = habit.completed[date.dateString] || false;
                return (
                  <div
                    key={`${habit.id}-${date.dateString}`}
                    className="min-w-[34px] flex items-center justify-center"
                  >
                    <button
                      onClick={() => onToggleHabit(habit.id, date.dateString)}
                      className="w-6 h-6 flex items-center justify-center"
                      aria-label={`${isCompleted ? 'Completed' : 'Not completed'}: ${habit.label} on ${date.display}`}
                    >
                      <div 
                        className={`w-4 h-4 rounded-sm transition-colors`}
                        style={{
                          backgroundColor: isCompleted ? getHabitColor(habit) : 'transparent',
                          borderWidth: '1px',
                          borderColor: getHabitColor(habit)
                        }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default HabitHistory;
