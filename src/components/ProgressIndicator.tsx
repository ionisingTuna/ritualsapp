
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
    <div className="flex flex-col md:flex-row items-stretch justify-center space-y-6 md:space-y-0 md:space-x-8 mb-14">
      <motion.div 
        className="w-full md:w-1/2 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="h-full p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-neon-orange/20 bg-gradient-to-br from-deep-black to-black/60 hover:border-neon-orange/30">
          <div className="text-center mb-5">
            {showLabels && (
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="bg-neon-orange/10 p-2 rounded-full">
                  <CircleDot size={18} className="text-neon-orange/90" />
                </div>
                <h3 className="text-sm font-semibold uppercase text-neon-orange/90 tracking-wide">Today's Progress</h3>
              </div>
            )}
          </div>
          <div className="h-5 w-full bg-black/40 rounded-full overflow-hidden mb-5 border border-neon-orange/10">
            <motion.div 
              className="h-full bg-neon-orange/80 rounded-full relative"
              initial={{ width: 0 }}
              animate={{ width: `${percentComplete}%` }}
              transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {percentComplete > 0 && (
                <div className="absolute top-0 right-0 h-full w-1.5 bg-white/10"></div>
              )}
            </motion.div>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            >
              <span className="font-mono text-2xl font-semibold text-neon-orange/90">{percentComplete}%</span>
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
        <Card className="h-full p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-neon-orange/20 bg-gradient-to-br from-deep-black to-black/60 hover:border-neon-orange/30">
          <div className="text-center mb-4">
            {showLabels && (
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="bg-neon-orange/10 p-2 rounded-full">
                  <Timer size={18} className="text-neon-orange/90" />
                </div>
                <h3 className="text-sm font-semibold uppercase text-neon-orange/90 tracking-wide">Current Streak</h3>
              </div>
            )}
          </div>
          <div className="flex items-center justify-center">
            <motion.div 
              className="w-24 h-24 rounded-full border-3 border-neon-orange/50 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                delay: 0.3 
              }}
            >
              <motion.span 
                className="font-mono text-3xl font-bold text-neon-orange/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >{streak}</motion.span>
            </motion.div>
          </div>
          <div className="text-center mt-3">
            <span className="text-sm text-neon-orange/60">days</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default ProgressIndicator;
