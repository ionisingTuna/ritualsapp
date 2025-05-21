
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

interface HabitFormProps {
  onAddHabit: (label: string, target: number, period: 'day' | 'week' | 'month') => Promise<void>;
}

const HabitForm = ({ onAddHabit }: HabitFormProps) => {
  const [label, setLabel] = useState<string>('');
  const [target, setTarget] = useState<number>(1);
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (label.trim()) {
      try {
        setIsSubmitting(true);
        await onAddHabit(label.trim(), target, period);
        setLabel('');
        setTarget(1);
        setPeriod('day');
        setIsFormVisible(false);
      } catch (error) {
        console.error("Error adding habit:", error);
      } finally {
        setIsSubmitting(false);
      }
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
          className="w-full border border-todoist-red/60 p-3 bg-todoist-white hover:bg-todoist-red/5 text-todoist-red transition-all duration-300 rounded-lg text-center flex items-center justify-center gap-2 shadow-sm"
          whileHover={{ scale: 1.02, boxShadow: "0 0 5px rgba(0, 0, 0, 0.05)" }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={16} />
          <span className="font-medium text-sm">Add New Habit</span>
        </motion.button>
      ) : (
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-4 border border-todoist-border p-4 rounded-lg bg-todoist-white shadow-sm"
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
              className="w-full border-b border-todoist-border py-2 px-1 bg-transparent text-sm focus:outline-none focus:border-todoist-red/40 text-todoist-gray-dark placeholder-todoist-gray/60"
              autoFocus
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-12 border-b border-todoist-border p-1.5 bg-transparent font-mono focus:outline-none text-center text-sm text-todoist-gray-dark"
            />
            <span className="text-xs text-todoist-gray">×</span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'day' | 'week' | 'month')}
              className="border-b border-todoist-border p-1.5 bg-transparent text-sm focus:outline-none text-todoist-gray-dark"
            >
              <option value="day" className="bg-todoist-white">Day</option>
              <option value="week" className="bg-todoist-white">Week</option>
              <option value="month" className="bg-todoist-white">Month</option>
            </select>
          </div>
          
          <div className="flex space-x-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFormVisible(false)}
              className="flex-1 text-xs h-8 border-todoist-border text-todoist-gray-dark hover:bg-todoist-gray-light"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 text-xs h-8 bg-todoist-red text-todoist-white hover:bg-todoist-red-dark"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding...' : 'Add'}
            </Button>
          </div>
        </motion.form>
      )}
    </motion.div>
  );
};

export default HabitForm;
