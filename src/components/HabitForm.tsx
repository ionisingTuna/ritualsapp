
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
      className="mb-12 w-full max-w-xs mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {!isFormVisible ? (
        <motion.button
          onClick={() => setIsFormVisible(true)}
          className="w-full border-2 border-neon-orange/70 p-4 bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange transition-all duration-300 rounded-lg text-center flex items-center justify-center gap-2"
          whileHover={{ boxShadow: "0 0 12px rgba(255, 140, 90, 0.4)" }}
        >
          <Plus size={18} />
          <span className="font-medium">Add New Habit</span>
        </motion.button>
      ) : (
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-4 border-2 border-neon-orange/70 p-6 rounded-lg bg-deep-black shadow-lg"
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
              className="w-full border-b-2 border-neon-orange/50 py-2 px-0 bg-transparent font-medium focus:outline-none focus:border-neon-orange/90 text-neon-orange placeholder-neon-orange/40"
              autoFocus
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-12 border-b-2 border-neon-orange/50 p-2 bg-transparent font-mono focus:outline-none text-center text-neon-orange"
            />
            <span className="text-sm text-neon-orange">×</span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'day' | 'week' | 'month')}
              className="border-b-2 border-neon-orange/50 p-2 bg-transparent font-medium focus:outline-none text-neon-orange"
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
              className="flex-1 border-neon-orange/70 text-neon-orange hover:bg-neon-orange/20"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-neon-orange text-deep-black hover:bg-neon-orange/90"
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
