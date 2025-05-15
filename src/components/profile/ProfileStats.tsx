
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfileMetrics {
  date: string;
  completion_percentage: number;
}

interface ProfileStatsProps {
  metrics: ProfileMetrics[];
  streak: number;
  totalHabits: number;
  averageCompletion: number;
}

const ProfileStats = ({ metrics, streak, totalHabits, averageCompletion }: ProfileStatsProps) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="border-2 border-black p-4">
          <p className="text-xs uppercase font-mono">Current Streak</p>
          <p className="text-3xl font-mono">{streak} day{streak !== 1 ? 's' : ''}</p>
        </div>
        
        <div className="border-2 border-black p-4">
          <p className="text-xs uppercase font-mono">Habits Tracked</p>
          <p className="text-3xl font-mono">{totalHabits}</p>
        </div>
        
        <div className="border-2 border-black p-4">
          <p className="text-xs uppercase font-mono">Average Completion</p>
          <p className="text-3xl font-mono">{averageCompletion}%</p>
        </div>
      </div>
      
      <div className="border-2 border-black p-4">
        <h3 className="font-mono text-sm uppercase mb-4">30 Day Completion Rate</h3>
        
        {metrics.length > 0 ? (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorPercentage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000000" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#000000" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => value.split(' ')[0]}
                />
                <YAxis 
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Completion']}
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '2px solid black',
                    fontFamily: 'monospace'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="completion_percentage" 
                  stroke="#000000" 
                  fillOpacity={1} 
                  fill="url(#colorPercentage)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center">
            <p className="text-sm font-mono">No data available yet</p>
          </div>
        )}
      </div>
    </>
  );
};

export default ProfileStats;
