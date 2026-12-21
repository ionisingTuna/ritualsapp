
import React, { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import HabitForm from '@/components/HabitForm';
import type { Habit } from '@/types/habit';

interface HabitFormContainerProps {
  showAddHabitForm: boolean;
  onShowAddHabitForm: () => void;
  onHideAddHabitForm: () => void;
  onAddHabit: (label: string, target: number, period: Habit['frequency']['period']) => Promise<void>;
  zenMode: boolean;
}

const HabitFormContainer = ({ 
  showAddHabitForm, 
  onShowAddHabitForm, 
  onHideAddHabitForm,
  onAddHabit,
  zenMode 
}: HabitFormContainerProps) => {
  const habitFormRef = useRef<HTMLDivElement>(null);

  const handleAddHabit: HabitFormContainerProps['onAddHabit'] = async (label, target, period) => {
    await onAddHabit(label, target, period);
    onHideAddHabitForm();
  };

  // Scroll to form whenever it becomes visible
  useEffect(() => {
    if (showAddHabitForm && habitFormRef.current) {
      setTimeout(() => {
        if (habitFormRef.current) {
          console.log("Scrolling to habit form");
          habitFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [showAddHabitForm]);

  // If zen mode is on, don't show anything
  if (zenMode) {
    return null;
  }

  return (
    <div className="mt-6 mb-16" ref={habitFormRef}>
      {showAddHabitForm ? (
        <HabitForm onAddHabit={handleAddHabit} />
      ) : (
        <div className="text-center">
          <Button 
            onClick={onShowAddHabitForm}
            variant="outline"
            size="sm"
            className="text-xs text-todoist-red border-todoist-red/50 hover:bg-todoist-red/5"
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            Add new habit
          </Button>
        </div>
      )}
    </div>
  );
};

export default HabitFormContainer;
