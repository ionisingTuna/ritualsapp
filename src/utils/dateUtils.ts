
import { format, subDays, isSameDay } from 'date-fns';

export interface DateInfo {
  date: Date;
  dateString: string;
  display: string;
  isToday: boolean;
}

export const generateDates = (daysToShow: number, startIndex: number, isMobile: boolean): DateInfo[] => {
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

// Generate a consistent color from a habit
export const getHabitColor = (habit: { label: string; color?: string }) => {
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
