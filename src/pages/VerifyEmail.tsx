
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(true);
  
  useEffect(() => {
    const verifyEmail = async () => {
      const email = searchParams.get('email');
      const token = searchParams.get('token');
      
      if (!email || !token) {
        toast({
          title: "Verification failed",
          description: "Missing email or verification token.",
          variant: "destructive"
        });
        setIsVerifying(false);
        return;
      }
      
      try {
        const { error } = await supabase.auth.verifyOtp({
          email,
          token,
          type: 'signup'
        });
        
        if (error) throw error;
        
        toast({
          title: "Email verified",
          description: "Your email has been verified successfully!",
        });
        
        // Redirect to login after a short delay
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
        
      } catch (error: any) {
        console.error('Verification error:', error);
        toast({
          title: "Verification failed",
          description: error.message || "Could not verify your email address.",
          variant: "destructive"
        });
      } finally {
        setIsVerifying(false);
      }
    };
    
    verifyEmail();
  }, [searchParams, navigate]);
  
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-mono uppercase mb-8">Email Verification</h1>
        
        {isVerifying ? (
          <div className="space-y-4">
            <div className="w-8 h-8 border-2 border-black border-t-transparent animate-spin rounded-full mx-auto"></div>
            <p className="font-mono">Verifying your email address...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="font-mono">Redirecting you shortly...</p>
            <button 
              onClick={() => navigate('/auth')}
              className="border-2 border-black p-2 bg-black text-white hover:bg-white hover:text-black transition-colors font-mono text-sm uppercase"
            >
              Return to login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
