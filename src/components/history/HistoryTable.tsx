
import React, { useEffect, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Habit } from '@/types/habit';
import { format } from 'date-fns';

interface DateInfo {
  date: Date;
  dateString: string;
  display: string;
  isToday: boolean;
}

interface HistoryTableProps {
  habits: Habit[];
  dates: DateInfo[];
  onToggleHabit: (habitId: string, date: string) => void;
  getHabitColor: (habit: Habit) => string;
}

const HistoryTable = ({ habits, dates, onToggleHabit, getHabitColor }: HistoryTableProps) => {
  // Track when data last updated to force re-renders
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now());

  // Effect to refresh the component whenever habits data changes
  useEffect(() => {
    setLastUpdate(Date.now());
  }, [habits, dates]);

  return (
    <ScrollArea className="w-full border rounded-lg bg-white shadow-sm">
      <div className="min-w-[640px]" key={`history-table-${lastUpdate}`}>
        {/* Header row with dates */}
        <div className="flex border-b sticky top-0 z-10 bg-gray-50">
          <div className="min-w-[160px] p-3 font-medium text-xs text-gray-500 border-r">Habit</div>
          {dates.map((date, index) => (
            <div 
              key={date.dateString} 
              className={`min-w-[45px] text-center p-2 text-xs font-medium ${date.isToday ? 'bg-black text-white' : 'text-gray-700'} ${index < dates.length - 1 ? 'border-r' : ''}`}
            >
              {date.display}
            </div>
          ))}
        </div>
        
        {/* Habits rows */}
        {habits.map((habit, habitIndex) => (
          <div 
            key={`${habit.id}-row-${lastUpdate}`} 
            className={`flex hover:bg-gray-50 ${habitIndex < habits.length - 1 ? 'border-b' : ''}`}
          >
            <div 
              className="min-w-[160px] p-3 font-medium text-xs flex items-center gap-2 border-r bg-gray-50"
            >
              <span 
                className="block w-3 h-3 rounded-full flex-shrink-0" 
                style={{backgroundColor: getHabitColor(habit)}}
              />
              <span className="truncate">{habit.label}</span>
            </div>
            
            {dates.map((date, dateIndex) => {
              const isCompleted = habit.completed[date.dateString] || false;
              
              return (
                <div
                  key={`${habit.id}-${date.dateString}-${isCompleted ? 'completed' : 'incomplete'}`}
                  className={`min-w-[45px] flex items-center justify-center py-2 ${date.isToday ? 'bg-black/5' : ''} ${dateIndex < dates.length - 1 ? 'border-r' : ''}`}
                >
                  <button
                    onClick={() => onToggleHabit(habit.id, date.dateString)}
                    className={`w-6 h-6 flex items-center justify-center rounded-sm transition-all ${date.isToday ? 'scale-110' : ''} hover:bg-gray-100`}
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

        {habits.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            <p className="text-sm mb-2">No habits added yet</p>
            <p className="text-xs text-gray-400">Add a habit to start tracking your progress</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
};

export default HistoryTable;
