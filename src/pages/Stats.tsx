
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHabitStore } from '@/hooks/useHabitStore';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid, Legend } from 'recharts';
import { useAuth } from '@/context/AuthContext';

const Stats = () => {
  const { habits, metrics, streak, averageCompletion } = useHabitStore();
  const { user } = useAuth();

  // Format metrics data for the charts
  const formattedMetrics = metrics?.map(metric => ({
    ...metric,
    date: new Date(metric.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  })) || [];

  // Calculate frequency distribution
  const frequencyDistribution = habits.reduce((acc, habit) => {
    const period = habit.frequency.period;
    acc[period] = (acc[period] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const frequencyData = Object.entries(frequencyDistribution).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  return (
    <div className="min-h-screen bg-white text-black p-6 md:p-8">
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-mono uppercase">Your Stats</h1>
        <Link 
          to="/app"
          className="font-mono text-xs border border-black px-3 py-1.5 hover:bg-black hover:text-white transition-simple"
        >
          Back to Habits
        </Link>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="border-2 border-black p-4">
            <p className="text-xs uppercase font-mono">Current Streak</p>
            <p className="text-3xl font-mono">{streak || 0} day{(streak || 0) !== 1 ? 's' : ''}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <p className="text-xs uppercase font-mono">Habits Tracked</p>
            <p className="text-3xl font-mono">{habits.length}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <p className="text-xs uppercase font-mono">Average Completion</p>
            <p className="text-3xl font-mono">{averageCompletion || 0}%</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border-2 border-black p-4">
            <h3 className="font-mono text-sm uppercase mb-4">Completion Rate</h3>
            
            {formattedMetrics.length > 0 ? (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={formattedMetrics} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorPercentage" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#000000" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#000000" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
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

          <div className="border-2 border-black p-4">
            <h3 className="font-mono text-sm uppercase mb-4">Frequency Distribution</h3>
            
            {frequencyData.length > 0 ? (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={frequencyData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white',
                        border: '2px solid black',
                        fontFamily: 'monospace'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="value" fill="#000000" name="Number of Habits" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center">
                <p className="text-sm font-mono">No habits created yet</p>
              </div>
            )}
          </div>

          <div className="border-2 border-black p-4 lg:col-span-2">
            <h3 className="font-mono text-sm uppercase mb-4">Your Habits</h3>
            
            {habits.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {habits.map(habit => (
                  <div key={habit.id} className="border-2 border-black p-3">
                    <h4 className="font-mono text-lg truncate">{habit.label}</h4>
                    <p className="text-xs font-mono mt-1">
                      Goal: {habit.frequency.target} times per {habit.frequency.period}
                    </p>
                    <p className="text-xs font-mono mt-1 text-gray-500">
                      Created: {new Date(habit.created).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center">
                <p className="text-sm font-mono">No habits created yet</p>
              </div>
            )}
          </div>
        </div>

        {!user && (
          <div className="mt-8 border-2 border-black p-6 text-center">
            <h3 className="font-mono text-lg mb-2">Create an Account</h3>
            <p className="text-sm mb-4">Sign up to sync your habits across devices and access more features.</p>
            <Link 
              to="/auth"
              className="inline-block font-mono text-sm border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-simple"
            >
              Sign Up / Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stats;
