
import React, { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Habit } from '@/types/habit';
import { format, subDays, parseISO, isSameDay } from 'date-fns';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

interface HabitHistoryProps {
  habits: Habit[];
  onToggleHabit: (habitId: string, date: string) => void;
  showLabels: boolean;
}

const HabitHistory: React.FC<HabitHistoryProps> = ({ habits, onToggleHabit, showLabels }) => {
  const [daysToShow, setDaysToShow] = useState(30);
  const [startIndex, setStartIndex] = useState(0);
  const isMobile = useIsMobile();
  
  // Generate dates for the last N days
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < daysToShow; i++) {
      const date = subDays(new Date(), i + startIndex);
      dates.push({
        date: date,
        dateString: format(date, 'yyyy-MM-dd'),
        display: format(date, isMobile ? 'MM/dd' : 'MMM dd'),
        isToday: isSameDay(date, new Date())
      });
    }
    return dates.reverse(); // Reverse to show oldest to newest (left to right)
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

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calendar size={20} className="text-gray-500" />
          <h2 className="text-lg font-semibold">Habit History</h2>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 mt-4 md:mt-0">
          <div className="flex items-center gap-2 p-1.5 border rounded-md bg-gray-50">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setDaysToShow(Math.max(7, daysToShow - 7))}
              className="h-7 px-2 text-xs"
              disabled={daysToShow <= 7}
            >
              -7
            </Button>
            <span className="text-xs font-medium px-1 min-w-[3rem] text-center">{daysToShow} days</span>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setDaysToShow(Math.min(90, daysToShow + 7))}
              className="h-7 px-2 text-xs"
              disabled={daysToShow >= 90}
            >
              +7
            </Button>
          </div>

          <div className="flex items-center gap-2 border rounded-md p-1 bg-gray-50">
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-7 w-7 p-0" 
              onClick={handlePrevPage}
              disabled={startIndex >= 365}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            {startIndex > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 px-2 text-xs" 
                onClick={handleResetView}
              >
                Today
              </Button>
            )}
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-7 w-7 p-0" 
              onClick={handleNextPage}
              disabled={startIndex === 0}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <ScrollArea className="w-full border rounded-lg bg-white shadow-sm">
        <div className="min-w-[640px]">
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
              key={habit.id} 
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
                    key={`${habit.id}-${date.dateString}`}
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
    </div>
  );
};

export default HabitHistory;
