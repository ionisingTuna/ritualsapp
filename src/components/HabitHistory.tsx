
import React, { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Habit } from '@/types/habit';
import { format, subDays, parseISO } from 'date-fns';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
        display: format(date, isMobile ? 'MM/dd' : 'MMM dd')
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
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Habit History</h2>
        
        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <div className="flex items-center mr-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setDaysToShow(prev => Math.max(7, prev - 7))}
              className="px-2 h-8"
            >
              <span className="text-xs">-7</span>
            </Button>
            <span className="text-xs mx-2">{daysToShow} days</span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setDaysToShow(prev => Math.min(90, prev + 7))}
              className="px-2 h-8"
            >
              <span className="text-xs">+7</span>
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8" 
              onClick={handlePrevPage}
              disabled={startIndex >= 365}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            {startIndex > 0 && (
              <Button 
                variant="outline" 
                size="sm" 
                className="h-8 px-2" 
                onClick={handleResetView}
              >
                <span className="text-xs">Today</span>
              </Button>
            )}
            
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8" 
              onClick={handleNextPage}
              disabled={startIndex === 0}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <ScrollArea className="w-full">
        <div className="min-w-[640px]">
          {/* Header row with dates */}
          <div className="flex border-b pb-2 mb-2">
            <div className="min-w-[120px] md:min-w-[180px] p-2 font-medium text-xs">Habit</div>
            {dates.map((date, index) => (
              <div 
                key={date.dateString} 
                className={`min-w-[40px] text-center text-xs ${date.dateString === format(new Date(), 'yyyy-MM-dd') ? 'font-bold bg-gray-100 rounded-t' : ''}`}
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
                const isToday = date.dateString === format(new Date(), 'yyyy-MM-dd');
                
                return (
                  <div
                    key={`${habit.id}-${date.dateString}`}
                    className={`min-w-[40px] flex items-center justify-center ${isToday ? 'bg-gray-100' : ''}`}
                  >
                    <button
                      onClick={() => onToggleHabit(habit.id, date.dateString)}
                      className="w-6 h-6 flex items-center justify-center"
                      aria-label={`${isCompleted ? 'Completed' : 'Not completed'}: ${habit.label} on ${date.display}`}
                    >
                      <div 
                        className={`w-4 h-4 rounded-sm transition-colors ${isToday ? 'scale-110' : ''}`}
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
            <div className="py-8 text-center text-gray-500">
              No habits added yet. Add a habit to start tracking your progress.
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

export default HabitHistory;
