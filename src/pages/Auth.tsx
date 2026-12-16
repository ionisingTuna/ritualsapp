
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/use-toast';
import { Navigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const { user, signIn, signUp } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  if (user) {
    return <Navigate to="/app" />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) throw error;
      } else {
        const { error, data } = await signUp(email, password);
        
        if (error) throw error;
        
        // Add null check for data.user
        if (data?.user) {
          try {
            // Get the email confirmation link
            const result = await supabase.auth.resend({
              type: 'signup',
              email,
            });
            
            if (result.error) throw result.error;
            
            // Define a verification status without using the confirmation_sent_at property
            // Just check if result.data exists and has a user property
            const verificationStatus = result.data && result.data.user 
              ? "verification-code-sent" 
              : "verification-pending";
                
            const verificationLink = `${window.location.origin}/auth/verify?email=${encodeURIComponent(email)}`;
              
            // Use string concatenation with the base URL from Supabase
            // Get the URL from the Supabase client
            const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wobzejnnesvgwbpzyelf.supabase.co';
              
            // Get the access token for the API call
            const { data: sessionData } = await supabase.auth.getSession();
            const accessToken = sessionData.session?.access_token;
              
            const response = await fetch(`${supabaseUrl}/functions/v1/send-verification`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
              },
              body: JSON.stringify({
                email,
                verification_link: verificationLink
              })
            });
              
            if (!response.ok) {
              throw new Error('Failed to send custom verification email');
            }
          } catch (emailError) {
            console.error('Failed to send custom email:', emailError);
            // Continue showing the standard message even if our custom email fails
          }
        }
        
        toast({
          title: "Check your email",
          description: "We've sent you a verification link",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-mono uppercase mb-8 text-center">Ritual Grid</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-xs uppercase mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-black p-2 font-mono text-sm"
              required
            />
          </div>
          
          <div>
            <label className="block font-mono text-xs uppercase mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-black p-2 font-mono text-sm"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="w-full border-2 border-black p-4 bg-black text-white hover:bg-white hover:text-black transition-simple text-center uppercase text-sm"
            disabled={isLoading}
          >
            {isLoading ? '...' : isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="font-mono text-xs uppercase"
          >
            {isLogin ? 'Need to create an account?' : 'Already have an account?'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
