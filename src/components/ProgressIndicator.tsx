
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
    <div className="flex flex-col md:flex-row items-stretch justify-center space-y-5 md:space-y-0 md:space-x-6 mb-12">
      <motion.div 
        className="w-full md:w-1/2 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="h-full p-5 shadow-sm transition-all duration-300 border-neon-orange/10 bg-gradient-to-b from-deep-black to-subtle-gray/90 hover:border-neon-orange/20">
          <div className="text-center mb-4">
            {showLabels && (
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="bg-neon-orange/10 p-1.5 rounded-full">
                  <CircleDot size={14} className="text-neon-orange/80" />
                </div>
                <h3 className="text-xs font-medium uppercase text-neon-orange/80 tracking-wide">Today's Progress</h3>
              </div>
            )}
          </div>
          <div className="h-4 w-full bg-deep-black rounded-full overflow-hidden mb-4 border border-neon-orange/5">
            <motion.div 
              className="h-full bg-neon-orange rounded-full relative"
              initial={{ width: 0 }}
              animate={{ width: `${percentComplete}%` }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
            />
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            >
              <span className="font-mono text-xl font-semibold text-neon-orange/90">{percentComplete}%</span>
            </motion.div>
          </div>
        </Card>
      </motion.div>
      
      <motion.div 
        className="w-full md:w-1/2 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      >
        <Card className="h-full p-5 shadow-sm transition-all duration-300 border-neon-orange/10 bg-gradient-to-b from-deep-black to-subtle-gray/90 hover:border-neon-orange/20">
          <div className="text-center mb-3">
            {showLabels && (
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="bg-neon-orange/10 p-1.5 rounded-full">
                  <Timer size={14} className="text-neon-orange/80" />
                </div>
                <h3 className="text-xs font-medium uppercase text-neon-orange/80 tracking-wide">Current Streak</h3>
              </div>
            )}
          </div>
          <div className="flex items-center justify-center">
            <motion.div 
              className="w-20 h-20 rounded-full border-2 border-neon-orange/40 flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.3 
              }}
            >
              <motion.span 
                className="font-mono text-2xl font-bold text-neon-orange/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >{streak}</motion.span>
            </motion.div>
          </div>
          <div className="text-center mt-2">
            <span className="text-xs text-neon-orange/60">days</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default ProgressIndicator;
