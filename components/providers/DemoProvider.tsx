'use client';

import { createContext, useContext, useState } from 'react';

interface DemoUser {
  id: string;
  email: string;
  username: string;
}

interface DemoContextType {
  user: DemoUser | null;
  session: { access_token: string } | null;
  loading: boolean;
  signUp: (email: string, password: string, username: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [session, setSession] = useState<{ access_token: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const signUp = async (email: string, password: string, username: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const demoUser: DemoUser = {
      id: 'demo-user-id',
      email,
      username,
    };
    
    setUser(demoUser);
    setSession({ access_token: 'demo-token' });
    setLoading(false);
    
    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const demoUser: DemoUser = {
      id: 'demo-user-id',
      email,
      username: email.split('@')[0],
    };
    
    setUser(demoUser);
    setSession({ access_token: 'demo-token' });
    setLoading(false);
    
    return { error: null };
  };

  const signOut = async () => {
    setUser(null);
    setSession(null);
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return (
    <DemoContext.Provider value={value}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
}

