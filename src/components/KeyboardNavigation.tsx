
import { useEffect } from 'react';
import { HabitShape } from '@/types/habit';

interface KeyboardNavigationProps {
  setZenMode: (value: React.SetStateAction<boolean>) => void;
  setHabitShape: (value: React.SetStateAction<HabitShape>) => void;
}

const KeyboardNavigation = ({ setZenMode, setHabitShape }: KeyboardNavigationProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'z') {
        setZenMode(prev => !prev);
      } else if (event.key === 's') {
        setHabitShape(prev => prev === 'square' ? 'circle' : 'square');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setZenMode, setHabitShape]);

  return null;
};

export default KeyboardNavigation;
