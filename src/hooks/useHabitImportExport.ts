
import { useCallback } from 'react';
import { Habit } from '@/types/habit';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/use-toast';

export const useHabitImportExport = (habits: Habit[], refreshHabits: () => Promise<void>) => {
  const { user } = useAuth();

  // Import habits from JSON
  const importHabits = useCallback(async (jsonData: string): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const importedHabits = JSON.parse(jsonData);
      if (!Array.isArray(importedHabits)) return false;
      
      // Validate the structure
      const validHabits = importedHabits.filter(h => 
        typeof h === 'object' && 
        typeof h.label === 'string' && 
        typeof h.frequency === 'object' &&
        typeof h.frequency.target === 'number' &&
        ['day', 'week', 'month'].includes(h.frequency.period)
      );
      
      if (validHabits.length === 0) return false;
      
      // Insert the habits
      for (const habit of validHabits) {
        await supabase.from('habits').insert({
          label: habit.label,
          target_frequency: habit.frequency.target,
          frequency_period: habit.frequency.period,
          user_id: user.id
        });
      }
      
      // Reload habits
      await refreshHabits();
      
      toast({
        title: "Import successful",
        description: `Imported ${validHabits.length} habits`
      });
      
      return true;
    } catch (error) {
      console.error("Error importing habits:", error);
      toast({
        title: "Import failed",
        description: "Invalid data format",
        variant: "destructive"
      });
      return false;
    }
  }, [user, refreshHabits]);

  // Export habits as JSON
  const exportHabits = useCallback((): string => {
    // Create a simplified version for export
    const exportData = habits.map(habit => ({
      label: habit.label,
      frequency: habit.frequency
    }));
    
    return JSON.stringify(exportData, null, 2);
  }, [habits]);

  return { importHabits, exportHabits };
};
