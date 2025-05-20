
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  zenMode: boolean;
}

const Navigation = ({ zenMode }: NavigationProps) => {
  const { signOut, user } = useAuth();

  if (zenMode) return null;

  return (
    <motion.div 
      className="absolute top-4 right-4 z-10"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="flex justify-center">
        <ul className="flex flex-wrap items-center gap-2">
          <li>
            <Button
              variant="outline"
              size="sm"
              className="bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange border-neon-orange font-normal text-xs px-4 h-8 rounded-full shadow-sm neon-border"
              asChild
            >
              <Link to="/stats">Stats</Link>
            </Button>
          </li>
          {user && (
            <>
              <li>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange border-neon-orange font-normal text-xs px-4 h-8 rounded-full shadow-sm neon-border"
                  asChild
                >
                  <Link to="/profile">Profile</Link>
                </Button>
              </li>
              <li>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange border-neon-orange font-normal text-xs px-4 h-8 rounded-full shadow-sm neon-border"
                  asChild
                >
                  <Link to="/public-profile">Public View</Link>
                </Button>
              </li>
              <li>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange border-neon-orange font-normal text-xs px-4 h-8 rounded-full shadow-sm neon-border"
                  onClick={() => signOut()}
                >
                  Sign Out
                </Button>
              </li>
            </>
          )}
          {!user && (
            <li>
              <Button
                variant="outline"
                size="sm"
                className="bg-deep-black hover:bg-neon-orange hover:text-deep-black text-neon-orange border-neon-orange font-normal text-xs px-4 h-8 rounded-full shadow-sm neon-border"
                asChild
              >
                <Link to="/auth">Sign In</Link>
              </Button>
            </li>
          )}
        </ul>
      </nav>
    </motion.div>
  );
};

export default Navigation;
