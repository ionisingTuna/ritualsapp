
import React, { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import HabitForm from '@/components/HabitForm';
import { useHabitStore } from '@/hooks/useHabitStore';

interface HabitFormContainerProps {
  showAddHabitForm: boolean;
  onShowAddHabitForm: () => void;
  onHideAddHabitForm: () => void;
  zenMode: boolean;
}

const HabitFormContainer = ({ 
  showAddHabitForm, 
  onShowAddHabitForm, 
  onHideAddHabitForm, 
  zenMode 
}: HabitFormContainerProps) => {
  const { addHabit } = useHabitStore();
  const habitFormRef = useRef<HTMLDivElement>(null);

  // Handle adding a new habit - updated to work with the async function
  const handleAddHabit = async (label: string, target: number, period: 'day' | 'week' | 'month') => {
    try {
      await addHabit(label, target, period);
      onHideAddHabitForm();
    } catch (error) {
      console.error("Error in handleAddHabit:", error);
    }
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
