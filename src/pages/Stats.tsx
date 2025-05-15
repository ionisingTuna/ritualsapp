
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { useSupabaseHabits } from '@/hooks/useSupabaseHabits';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Calendar, Info, BarChart as BarChartIcon, TrendingUp } from 'lucide-react';
import { format, subDays, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';

interface MetricsData {
  date: string;
  formattedDate: string;
  completion_percentage: number;
}

interface HabitFrequency {
  name: string;
  count: number;
}

const Stats = () => {
  const { user } = useAuth();
  const { habits } = useSupabaseHabits();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<MetricsData[]>([]);
  const [habitFrequency, setHabitFrequency] = useState<HabitFrequency[]>([]);
  const [streak, setStreak] = useState(0);
  const [averageCompletion, setAverageCompletion] = useState(0);
  const [bestDay, setBestDay] = useState<string | null>(null);
  const [worstDay, setWorstDay] = useState<string | null>(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        
        // Get metrics from last 30 days
        const thirtyDaysAgo = subDays(new Date(), 30).toISOString().split('T')[0];
        
        const { data, error } = await supabase
          .from('habit_metrics')
          .select('*')
          .eq('user_id', user.id)
          .gte('date', thirtyDaysAgo)
          .order('date', { ascending: true });
          
        if (error) throw error;
        
        if (data && data.length > 0) {
          const processedData: MetricsData[] = data.map(item => ({
            date: item.date,
            formattedDate: format(parseISO(item.date), 'MMM d'),
            completion_percentage: item.completion_percentage
          }));
          
          setMetrics(processedData);
          
          // Calculate stats
          let currentStreak = 0;
          const sortedByDate = [...data].sort((a, b) => 
            new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          
          // Calculate streak
          for (const metric of sortedByDate) {
            if (metric.completion_percentage > 0) {
              currentStreak++;
            } else {
              break;
            }
          }
          setStreak(currentStreak);
          
          // Calculate average completion
          const avgCompletion = data.reduce((sum, item) => sum + item.completion_percentage, 0) / data.length;
          setAverageCompletion(Math.round(avgCompletion));
          
          // Find best and worst days
          const bestMetric = [...data].sort((a, b) => b.completion_percentage - a.completion_percentage)[0];
          const worstMetric = [...data].sort((a, b) => a.completion_percentage - b.completion_percentage)[0];
          
          setBestDay(format(parseISO(bestMetric.date), 'EEEE'));
          setWorstDay(format(parseISO(worstMetric.date), 'EEEE'));
          
          // Calculate habit frequency by period
          const habitsByPeriod: Record<string, number> = {
            'Daily': 0,
            'Weekly': 0,
            'Monthly': 0
          };
          
          habits.forEach(habit => {
            if (habit.frequency.period === 'day') habitsByPeriod['Daily']++;
            else if (habit.frequency.period === 'week') habitsByPeriod['Weekly']++;
            else if (habit.frequency.period === 'month') habitsByPeriod['Monthly']++;
          });
          
          const frequencyData = Object.entries(habitsByPeriod).map(([name, count]) => ({
            name,
            count
          }));
          
          setHabitFrequency(frequencyData);
        }
      } catch (error) {
        console.error('Error fetching metrics:', error);
        toast({
          title: "Error loading stats",
          description: "Please try again later",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchMetrics();
  }, [user, habits]);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  const barColors = ['#000000', '#333333', '#666666'];

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-4 md:p-8">
      <h1 className="text-2xl font-mono uppercase mb-8">Habit Stats</h1>
      
      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={18} />
              <p className="text-xs font-mono uppercase">Current Streak</p>
            </div>
            <p className="text-3xl font-mono">{streak} day{streak !== 1 ? 's' : ''}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChartIcon size={18} />
              <p className="text-xs font-mono uppercase">Average Completion</p>
            </div>
            <p className="text-3xl font-mono">{averageCompletion}%</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} />
              <p className="text-xs font-mono uppercase">Best Day</p>
            </div>
            <p className="text-3xl font-mono">{bestDay || "N/A"}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <Info size={18} />
              <p className="text-xs font-mono uppercase">Habits Count</p>
            </div>
            <p className="text-3xl font-mono">{habits.length}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 border-2 border-black p-4">
            <h2 className="text-sm font-mono uppercase mb-4">30 Day Completion Rate</h2>
            <div className="h-64">
              {metrics.length > 0 ? (
                <ChartContainer
                  config={{
                    completion: {
                      theme: {
                        light: "#000000",
                        dark: "#000000"
                      }
                    }
                  }}
                >
                  <AreaChart data={metrics}>
                    <defs>
                      <linearGradient id="colorCompletion" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#000000" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#000000" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="formattedDate" 
                      tick={{ fontSize: 12 }}
                      tickMargin={5}
                    />
                    <YAxis 
                      domain={[0, 100]}
                      tick={{ fontSize: 12 }}
                      tickFormatter={(value) => `${value}%`}
                      tickMargin={5}
                    />
                    <ChartTooltip 
                      content={
                        <ChartTooltipContent
                          formatter={(value) => `${value}%`}
                          labelFormatter={(label) => `${label}`}
                        />
                      }
                    />
                    <Area 
                      type="monotone" 
                      name="Completion" 
                      dataKey="completion_percentage" 
                      stroke="#000000" 
                      fill="url(#colorCompletion)" 
                    />
                  </AreaChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-sm font-mono">No data available yet</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="border-2 border-black p-4">
            <h2 className="text-sm font-mono uppercase mb-4">Habit Frequency</h2>
            <div className="h-64">
              {habitFrequency.length > 0 ? (
                <ChartContainer
                  config={{
                    frequency: {
                      theme: {
                        light: "#000000",
                        dark: "#000000"
                      }
                    }
                  }}
                >
                  <BarChart data={habitFrequency}>
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      allowDecimals={false}
                    />
                    <ChartTooltip 
                      content={
                        <ChartTooltipContent
                          formatter={(value) => `${value}`}
                          labelFormatter={(label) => `${label} habits`}
                        />
                      }
                    />
                    <Bar 
                      dataKey="count" 
                      name="Habits"
                    >
                      {habitFrequency.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-sm font-mono">No data available yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center">
          <Link 
            to="/"
            className="font-mono text-xs border border-black px-4 py-2 hover:bg-black hover:text-white transition-simple"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Stats;
