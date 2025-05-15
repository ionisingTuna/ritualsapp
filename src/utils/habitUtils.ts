
import { Habit, HabitStatus } from '@/types/habit';

// Get today's date in YYYY-MM-DD format
export const getToday = (): string => {
  return new Date().toISOString().split('T')[0];
};

// Calculate habit status (completion rate and streak)
export const calculateHabitStatus = (habit: Habit, habits: Habit[]): HabitStatus => {
  const today = getToday();
  const completed = habit.completed[today] || false;
  
  // Calculate streak
  let streak = 0;
  const currentDate = new Date();
  
  while (true) {
    const dateString = new Date(
      currentDate.setDate(currentDate.getDate() - streak)
    ).toISOString().split('T')[0];
    
    if (habit.completed[dateString]) {
      streak++;
    } else {
      break;
    }
  }
  
  // Calculate percentage complete for today
  const allHabits = habits.length;
  const completedHabits = habits.filter(h => h.completed[today]).length;
  const percentComplete = allHabits > 0 ? Math.round((completedHabits / allHabits) * 100) : 0;
  
  return { completed, streak, percentComplete };
};
