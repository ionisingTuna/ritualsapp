
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

interface NavigationProps {
  zenMode: boolean;
}

const Navigation = ({ zenMode }: NavigationProps) => {
  const { signOut, user } = useAuth();

  if (zenMode) return null;

  return (
    <div className="absolute top-4 right-4">
      <nav className="flex justify-center">
        <ul className="flex flex-wrap gap-3">
          <li>
            <Link 
              to="/stats"
              className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
            >
              Stats
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link 
                  to="/profile"
                  className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link 
                  to="/public-profile"
                  className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                >
                  Public View
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => signOut()}
                  className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
                  aria-label="Sign Out"
                >
                  Sign Out
                </button>
              </li>
            </>
          )}
          {!user && (
            <li>
              <Link 
                to="/auth"
                className="font-mono text-xs border border-black px-4 py-1.5 min-w-[5rem] inline-block hover:bg-black hover:text-white transition-simple text-center"
              >
                Sign In
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Navigation;
