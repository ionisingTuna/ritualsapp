
import React from 'react';

interface KeyboardShortcutsProps {
  zenMode: boolean;
}

const KeyboardShortcuts = ({ zenMode }: KeyboardShortcutsProps) => {
  if (zenMode) return null;
  
  return (
    <footer className="fixed bottom-4 w-full text-center text-xs opacity-50">
      Press 'Z' for Zen Mode • Press 'S' to change shape • Press 'V' to toggle view
    </footer>
  );
};

export default KeyboardShortcuts;
