
import React, { useState } from 'react';

interface HabitFormProps {
  onAddHabit: (label: string, target: number, period: 'day' | 'week' | 'month') => void;
}

const HabitForm = ({ onAddHabit }: HabitFormProps) => {
  const [label, setLabel] = useState<string>('');
  const [target, setTarget] = useState<number>(1);
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (label.trim()) {
      onAddHabit(label.trim(), target, period);
      setLabel('');
      setTarget(1);
      setPeriod('day');
      setIsFormVisible(false);
    }
  };

  return (
    <div className="mb-8 w-full max-w-xs mx-auto">
      {!isFormVisible ? (
        <button
          onClick={() => setIsFormVisible(true)}
          className="w-full border-2 border-black p-4 bg-white hover:bg-black hover:text-white transition-simple text-center uppercase text-sm"
        >
          Add Habit
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 border-2 border-black p-4">
          <div>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value.substring(0, 12))}
              placeholder="HABIT (12 CHARS)"
              maxLength={12}
              className="w-full border-b-2 border-black py-2 px-0 bg-transparent font-mono focus:outline-none uppercase text-sm"
              autoFocus
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-12 border-b-2 border-black p-2 bg-transparent font-mono focus:outline-none text-center"
            />
            <span className="text-sm">×</span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'day' | 'week' | 'month')}
              className="border-b-2 border-black p-2 bg-transparent font-mono focus:outline-none uppercase text-sm"
            >
              <option value="day">DAY</option>
              <option value="week">WEEK</option>
              <option value="month">MONTH</option>
            </select>
          </div>
          
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={() => setIsFormVisible(false)}
              className="flex-1 border-2 border-black p-2 bg-white hover:bg-black hover:text-white transition-simple uppercase text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 border-2 border-black p-2 bg-black text-white hover:bg-white hover:text-black transition-simple uppercase text-xs"
            >
              Add
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default HabitForm;
