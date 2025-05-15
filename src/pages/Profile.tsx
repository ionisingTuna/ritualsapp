
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';
import { Switch } from '@/components/ui/switch';
import { User, ArrowLeft } from 'lucide-react';

interface ProfileData {
  username: string | null;
  display_name: string | null;
  bio: string | null;
  is_profile_public: boolean;
  public_profile_id: string | null;
}

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileData>({ 
    username: null,
    display_name: null,
    bio: null,
    is_profile_public: false,
    public_profile_id: null
  });
  
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [publicUrl, setPublicUrl] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('username, display_name, bio, is_profile_public, public_profile_id')
          .eq('id', user.id)
          .single();

        if (error) throw error;
        
        setProfile(data || { 
          username: null,
          display_name: null,
          bio: null,
          is_profile_public: false,
          public_profile_id: null
        });
        
        setUsername(data?.username || '');
        setDisplayName(data?.display_name || '');
        setBio(data?.bio || '');
        setIsPublic(data?.is_profile_public || false);
        
        if (data?.public_profile_id) {
          const baseUrl = window.location.origin;
          setPublicUrl(`${baseUrl}/public/${data.public_profile_id}`);
        }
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
      // Generate a new public profile ID if it doesn't exist and profile is public
      let publicProfileId = profile.public_profile_id;
      if (!publicProfileId && isPublic) {
        publicProfileId = Math.random().toString(36).substring(2, 10);
      }
      
      const { error } = await supabase
        .from('profiles')
        .update({ 
          username, 
          display_name: displayName,
          bio,
          is_profile_public: isPublic,
          public_profile_id: publicProfileId
        })
        .eq('id', user.id);

      if (error) throw error;
      
      setProfile(prev => ({ 
        ...prev, 
        username, 
        display_name: displayName,
        bio,
        is_profile_public: isPublic,
        public_profile_id: publicProfileId
      }));
      
      // Update the public URL if needed
      if (publicProfileId) {
        const baseUrl = window.location.origin;
        setPublicUrl(`${baseUrl}/public/${publicProfileId}`);
      }
      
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
        <div className="w-8 h-8 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-mono uppercase">Profile</h1>
          <Link
            to="/"
            className="flex items-center gap-2 font-mono text-xs border border-black px-3 py-1.5 hover:bg-black hover:text-white transition-simple"
          >
            <ArrowLeft size={14} />
            Back
          </Link>
        </div>

        <div className="border-2 border-black p-6 bg-white">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full border-2 border-black flex items-center justify-center bg-gray-100">
              <User size={32} />
            </div>
          </div>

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
            
            <div>
              <label className="block font-mono text-xs uppercase mb-2">
                Display Name (Public Profile)
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full border-2 border-black p-2 font-mono text-sm"
                placeholder="How you want to be known publicly"
              />
            </div>
            
            <div>
              <label className="block font-mono text-xs uppercase mb-2">
                Bio (Public Profile)
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full border-2 border-black p-2 font-mono text-sm"
                placeholder="A short bio about yourself"
                rows={3}
              />
            </div>
            
            <div className="flex items-center justify-between border p-3 border-black">
              <label className="font-mono text-xs uppercase">
                Make Profile Public
              </label>
              <Switch
                checked={isPublic}
                onCheckedChange={setIsPublic}
              />
            </div>
            
            {isPublic && publicUrl && (
              <div className="p-4 bg-gray-100 border-2 border-black">
                <p className="text-xs mb-2 uppercase font-mono">Your public profile link:</p>
                <p className="text-sm font-mono break-all bg-white p-2 border border-black">{publicUrl}</p>
                <p className="text-xs mt-2 text-gray-500">Share this link to let others see your habit consistency</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full border-2 border-black p-3 bg-black text-white hover:bg-white hover:text-black transition-simple text-center uppercase text-sm"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
        
        <div className="mt-8 flex space-x-4">
          <Link 
            to="/public-profile"
            className="flex-1 text-center border-2 border-black p-3 bg-white hover:bg-black hover:text-white transition-simple uppercase text-sm"
          >
            View Public Profile
          </Link>
          
          <Link 
            to="/stats"
            className="flex-1 text-center border-2 border-black p-3 bg-white hover:bg-black hover:text-white transition-simple uppercase text-sm"
          >
            View Stats
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
