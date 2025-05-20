
import React from 'react';
import { History } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface HistoryHeaderProps {
  title?: string;
  children?: React.ReactNode;
}

const HistoryHeader = ({ title = "Habit History", children }: HistoryHeaderProps) => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8"
    >
      <Card className="shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between p-6">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className="bg-primary/10 p-3 rounded-full">
              <History size={22} className="text-primary" />
            </div>
            <h2 className="text-xl font-semibold">{title}</h2>
          </div>
          <div>
            {children}
          </div>
        </CardHeader>
      </Card>
    </motion.div>
  );
};

export default HistoryHeader;
