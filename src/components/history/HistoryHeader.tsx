
import React from 'react';
import { History } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/card';

interface HistoryHeaderProps {
  title?: string;
  children?: React.ReactNode;
}

const HistoryHeader = ({ title = "Habit History", children }: HistoryHeaderProps) => {
  return (
    <Card className="mb-6 shadow-sm">
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <History size={20} className="text-primary" />
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {children}
      </CardHeader>
    </Card>
  );
};

export default HistoryHeader;
