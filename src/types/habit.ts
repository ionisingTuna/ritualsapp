
export interface Habit {
  id: string;
  label: string;
  frequency: {
    target: number;
    period: 'day' | 'week' | 'month';
  };
  completed: Record<string, boolean>;
  created: string;
  color?: string; // Optional color field
}

export interface HabitStatus {
  completed: boolean;
  streak: number;
  percentComplete: number;
}

export type HabitShape = 'square' | 'circle';
