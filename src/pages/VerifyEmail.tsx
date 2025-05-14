
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false);
  const email = searchParams.get('email');
  
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-mono uppercase mb-8">Email Verification</h1>
        
        <div className="space-y-4">
          <p className="font-mono">Please check your email inbox for a verification link.</p>
          <p className="font-mono text-sm">If you don't see the email, check your spam folder.</p>
          
          <button 
            onClick={() => navigate('/auth')}
            className="border-2 border-black p-2 bg-black text-white hover:bg-white hover:text-black transition-colors font-mono text-sm uppercase"
          >
            Return to login
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
