
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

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
    <motion.div 
      className="mb-10 w-full max-w-xs mx-auto"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      {!isFormVisible ? (
        <motion.button
          onClick={() => setIsFormVisible(true)}
          className="w-full border border-neon-orange/30 p-3 bg-deep-black hover:bg-subtle-gray text-neon-orange/80 transition-all duration-300 rounded-lg text-center flex items-center justify-center gap-2 shadow-sm"
          whileHover={{ scale: 1.02, boxShadow: "0 0 5px rgba(255, 122, 69, 0.2)" }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={16} />
          <span className="font-medium text-sm">Add New Habit</span>
        </motion.button>
      ) : (
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-4 border border-neon-orange/30 p-4 rounded-lg bg-deep-black shadow-sm"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <div>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value.substring(0, 12))}
              placeholder="Habit name (max 12 chars)"
              maxLength={12}
              className="w-full border-b border-neon-orange/30 py-2 px-1 bg-transparent text-sm focus:outline-none focus:border-neon-orange/60 text-neon-orange/90 placeholder-neon-orange/40"
              autoFocus
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-12 border-b border-neon-orange/30 p-1.5 bg-transparent font-mono focus:outline-none text-center text-sm text-neon-orange/90"
            />
            <span className="text-xs text-neon-orange/70">×</span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'day' | 'week' | 'month')}
              className="border-b border-neon-orange/30 p-1.5 bg-transparent text-sm focus:outline-none text-neon-orange/90"
            >
              <option value="day" className="bg-deep-black">Day</option>
              <option value="week" className="bg-deep-black">Week</option>
              <option value="month" className="bg-deep-black">Month</option>
            </select>
          </div>
          
          <div className="flex space-x-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFormVisible(false)}
              className="flex-1 text-xs h-8 border-neon-orange/20 text-neon-orange/80 hover:bg-subtle-gray"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 text-xs h-8 bg-neon-orange text-deep-black hover:bg-light-orange"
            >
              Add
            </Button>
          </div>
        </motion.form>
      )}
    </motion.div>
  );
};

export default HabitForm;
