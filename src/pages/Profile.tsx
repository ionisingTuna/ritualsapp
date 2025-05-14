
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

interface ProfileData {
  username: string | null;
}

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileData>({ username: null });
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('username')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        
        setProfile(data || { username: null });
        setUsername(data?.username || '');
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const updateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ username })
        .eq('id', user.id);

      if (error) throw error;
      
      setProfile(prev => ({ ...prev, username }));
      toast({
        title: "Profile updated",
        description: "Your profile has been successfully updated"
      });
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast({
        title: "Update failed",
        description: error.message || "An error occurred",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-4 md:p-8">
      <h1 className="text-2xl font-mono uppercase mb-8">Profile</h1>

      <div className="w-full max-w-md">
        <form onSubmit={updateProfile} className="space-y-6">
          <div>
            <label className="block font-mono text-xs uppercase mb-2">
              Email
            </label>
            <input
              type="text"
              value={user?.email || ''}
              disabled
              className="w-full border-2 border-black bg-gray-100 p-2 font-mono text-sm"
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-2 border-black p-2 font-mono text-sm"
              placeholder="Set a username"
            />
          </div>

          <div className="flex gap-4">
            <Link 
              to="/"
              className="flex-1 border-2 border-black p-3 bg-white hover:bg-black hover:text-white transition-simple text-center uppercase text-sm"
            >
              Cancel
            </Link>
            
            <button
              type="submit"
              className="flex-1 border-2 border-black p-3 bg-black text-white hover:bg-white hover:text-black transition-simple text-center uppercase text-sm"
              disabled={isSaving}
            >
              {isSaving ? '...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
