
import React from 'react';
import { History } from 'lucide-react';

interface HistoryHeaderProps {
  title?: string;
  children?: React.ReactNode;
}

const HistoryHeader = ({ title = "Notes History", children }: HistoryHeaderProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center gap-2">
        <History size={20} className="text-gray-500" />
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
};

export default HistoryHeader;
