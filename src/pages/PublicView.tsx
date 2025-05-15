
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, BarChart, Award } from 'lucide-react';

interface ProfileMetrics {
  date: string;
  completion_percentage: number;
}

const PublicView = () => {
  const { profileId } = useParams();
  const [displayName, setDisplayName] = useState<string>("Anonymous");
  const [bio, setBio] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<ProfileMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [totalHabits, setTotalHabits] = useState(0);
  const [averageCompletion, setAverageCompletion] = useState(0);

  useEffect(() => {
    const fetchPublicProfile = async () => {
      if (!profileId) {
        setError("No profile ID provided");
        setLoading(false);
        return;
      }

      try {
        // Get user ID from public profile ID
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('id, display_name, bio')
          .eq('public_profile_id', profileId)
          .eq('is_profile_public', true)
          .single();

        if (profileError || !profileData) {
          setError("Profile not found or not public");
          setLoading(false);
          return;
        }

        setDisplayName(profileData.display_name || "Anonymous");
        setBio(profileData.bio);

        // Get metrics for this user
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30); // Last 30 days

        const { data: metricsData, error: metricsError } = await supabase
          .from('habit_metrics')
          .select('*')
          .eq('user_id', profileData.id)
          .gte('date', startDate.toISOString().split('T')[0])
          .order('date', { ascending: true });

        if (metricsError) throw metricsError;

        // Process metrics data
        const processedMetrics = metricsData.map(m => ({
          date: new Date(m.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          completion_percentage: m.completion_percentage
        }));

        setMetrics(processedMetrics);

        // Calculate stats
        if (metricsData.length > 0) {
          let currentStreak = 0;
          
          // Sort by most recent first for streak calculation
          const sortedMetrics = [...metricsData].sort((a, b) => 
            new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          
          // Calculate streak (consecutive days with completion > 0)
          for (const metric of sortedMetrics) {
            if (metric.completion_percentage > 0) {
              currentStreak++;
            } else {
              break;
            }
          }
          
          setStreak(currentStreak);
          
          // Calculate average habits
          const avgTotal = metricsData.reduce((sum, item) => sum + item.total_habits, 0) / metricsData.length;
          setTotalHabits(Math.round(avgTotal));
          
          // Calculate average completion percentage
          const avgCompletion = metricsData.reduce((sum, item) => sum + item.completion_percentage, 0) / metricsData.length;
          setAverageCompletion(Math.round(avgCompletion));
        }
      } catch (error) {
        console.error('Error fetching public profile:', error);
        setError("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProfile();
  }, [profileId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-mono uppercase mb-4">Ritual Grid</h1>
        <div className="border-2 border-black p-8 max-w-md text-center">
          <p className="text-lg font-mono mb-4">{error}</p>
          <Link 
            to="/auth" 
            className="inline-block font-mono text-sm border border-black px-4 py-2 hover:bg-black hover:text-white transition-simple mt-4"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-4 md:p-8">
      <h1 className="text-2xl font-mono uppercase mb-6">Ritual Grid</h1>
      
      <div className="w-full max-w-3xl">
        <div className="border-2 border-black p-6 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 rounded-full bg-black text-white flex items-center justify-center font-mono text-xl">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-mono">{displayName}'s Profile</h2>
              {bio && <p className="text-sm mt-1 max-w-md">{bio}</p>}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={18} />
              <p className="text-xs uppercase font-mono">Current Streak</p>
            </div>
            <p className="text-3xl font-mono">{streak} day{streak !== 1 ? 's' : ''}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart size={18} />
              <p className="text-xs uppercase font-mono">Habits Tracked</p>
            </div>
            <p className="text-3xl font-mono">{totalHabits}</p>
          </div>
          
          <div className="border-2 border-black p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award size={18} />
              <p className="text-xs uppercase font-mono">Average Completion</p>
            </div>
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

        <div className="mt-8 flex justify-center">
          <a 
            href="/auth"
            className="font-mono text-xs border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-simple"
          >
            Create Your Own Habit Tracker
          </a>
        </div>
      </div>
    </div>
  );
};

export default PublicView;
