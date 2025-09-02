'use client';

import { useEffect, useState } from 'react';

export function EnvCheck() {
  const [envStatus, setEnvStatus] = useState<{
    supabaseUrl: boolean;
    supabaseKey: boolean;
    allGood: boolean;
  }>({
    supabaseUrl: false,
    supabaseKey: false,
    allGood: false,
  });

  useEffect(() => {
    const supabaseUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    setEnvStatus({
      supabaseUrl,
      supabaseKey,
      allGood: supabaseUrl && supabaseKey,
    });
  }, []);

  if (envStatus.allGood) {
    return null; // Don't show anything if everything is good
  }

  return (
    <div className="fixed top-4 right-4 bg-red-900 border border-red-500 rounded-lg p-4 text-white z-50 max-w-md">
      <h3 className="font-bold mb-2">⚠️ Environment Configuration Issue</h3>
      <div className="space-y-1 text-sm">
        <div className={envStatus.supabaseUrl ? 'text-green-300' : 'text-red-300'}>
          {envStatus.supabaseUrl ? '✅' : '❌'} NEXT_PUBLIC_SUPABASE_URL
        </div>
        <div className={envStatus.supabaseKey ? 'text-green-300' : 'text-red-300'}>
          {envStatus.supabaseKey ? '✅' : '❌'} NEXT_PUBLIC_SUPABASE_ANON_KEY
        </div>
      </div>
      <p className="text-xs mt-2 text-red-200">
        Please create a .env.local file with your Supabase credentials.
      </p>
    </div>
  );
}

