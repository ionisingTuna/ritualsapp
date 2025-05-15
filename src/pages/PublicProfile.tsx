
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ProfileMetrics {
  date: string;
  completion_percentage: number;
}

const PublicProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [bio, setBio] = useState<string | null>(null);
  const [publicId, setPublicId] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<ProfileMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);
  const [totalHabits, setTotalHabits] = useState(0);
  const [averageCompletion, setAverageCompletion] = useState(0);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user) return;
      
      try {
        // Get profile data
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('display_name, bio, public_profile_id, is_profile_public')
          .eq('id', user.id)
          .single();
          
        if (profileError) throw profileError;
        
        if (!profileData.is_profile_public) {
          // Profile is not public, redirect to profile settings
          toast({
            title: "Profile Not Public",
            description: "Please enable public profile in your settings",
            variant: "destructive"
          });
          navigate('/profile');
          return;
        }
        
        setDisplayName(profileData.display_name || "Anonymous");
        setBio(profileData.bio || "");
        setPublicId(profileData.public_profile_id);
        
        // Get metrics
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30); // Last 30 days
        
        const { data: metricsData, error: metricsError } = await supabase
          .from('habit_metrics')
          .select('*')
          .eq('user_id', user.id)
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
          const today = new Date().toISOString().split('T')[0];
          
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
        console.error('Error fetching profile data:', error);
        toast({
          title: "Error",
          description: "Failed to load profile data",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, [user, navigate]);

  // Helper function to generate shareable URL
  const getShareableUrl = () => {
    if (!publicId) return '';
    return `${window.location.origin}/public/${publicId}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-4 md:p-8">
      <h1 className="text-2xl font-mono uppercase mb-6">Public Profile</h1>
      
      <div className="w-full max-w-3xl">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h2 className="text-xl font-mono">{displayName}</h2>
            {bio && <p className="text-sm mt-2 max-w-md">{bio}</p>}
          </div>
          
          <Link 
            to="/profile" 
            className="mt-4 sm:mt-0 font-mono text-xs border border-black px-3 py-1.5 hover:bg-black hover:text-white transition-simple"
          >
            Edit Profile
          </Link>
        </div>
        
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
        
        {publicId && (
          <div className="mt-8 p-4 border border-black bg-gray-100">
            <p className="text-xs mb-2 uppercase font-mono">Shareable Profile Link:</p>
            <p className="text-sm font-mono break-all">{getShareableUrl()}</p>
          </div>
        )}
        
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

export default PublicProfile;
