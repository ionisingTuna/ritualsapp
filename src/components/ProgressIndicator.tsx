
import React from 'react';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { CircleDot, Timer } from 'lucide-react';

interface ProgressIndicatorProps {
  percentComplete: number;
  streak: number;
  showLabels: boolean;
}

const ProgressIndicator = ({
  percentComplete,
  streak,
  showLabels
}: ProgressIndicatorProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8 mb-12">
      <Card className="w-full md:w-1/2 max-w-xs p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
        <div className="text-center mb-4">
          {showLabels && (
            <div className="flex items-center justify-center gap-3 mb-3">
              <CircleDot size={20} className="text-primary" />
              <h3 className="text-sm font-medium uppercase text-gray-600">Today's Progress</h3>
            </div>
          )}
        </div>
        <div className="h-5 w-full bg-gray-100 rounded-full overflow-hidden mb-4">
          <motion.div 
            className="h-full bg-primary rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: `${percentComplete}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
        <div className="text-center">
          <motion.span 
            className="font-mono text-xl font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {percentComplete}%
          </motion.span>
        </div>
      </Card>
      
      <Card className="w-full md:w-1/2 max-w-xs p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
        <div className="text-center mb-4">
          {showLabels && (
            <div className="flex items-center justify-center gap-3 mb-3">
              <Timer size={20} className="text-primary" />
              <h3 className="text-sm font-medium uppercase text-gray-600">Current Streak</h3>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center">
          <motion.div 
            className="w-24 h-24 rounded-full border-4 border-primary flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <span className="font-mono text-3xl font-bold">{streak}</span>
          </motion.div>
        </div>
        <div className="text-center mt-3">
          <span className="text-sm text-gray-500">days</span>
        </div>
      </Card>
    </div>
  );
};

export default ProgressIndicator;
