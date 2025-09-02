'use client';

import { useState } from 'react';
import { useDemo } from '@/components/providers/DemoProvider';
import { Button } from '@/components/ui/Button';
import { Menu, Bell, User, LogOut, Settings } from 'lucide-react';
import { User as UserType } from '@/types';

interface HeaderProps {
  onMenuClick: () => void;
  user: UserType | null;
}

export function Header({ onMenuClick, user }: HeaderProps) {
  const { signOut } = useDemo();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    signOut();
    setShowUserMenu(false);
  };

  return (
    <header className="glass-effect border-b border-gray-800/50 backdrop-blur-xl">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-gray-800/50 transition-all duration-200"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Logo - hidden on mobile */}
        <div className="hidden lg:flex items-center">
          <h1 className="text-xl font-bold text-gradient">
            Suntekai Task Tracker
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-gray-800/50 relative transition-all duration-200">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-gray-800/50 transition-all duration-200"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center shadow-lg">
                <span className="text-white text-sm font-semibold">
                  {user?.firstName?.[0] || user?.username?.[0] || 'U'}
                </span>
              </div>
              <span className="hidden sm:block text-sm font-semibold text-gray-200">
                {user?.firstName || user?.username}
              </span>
            </button>

            {/* User dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 glass-card rounded-xl shadow-2xl py-2 z-50 border border-gray-800/50 animate-fade-in">
                <div className="px-4 py-3 border-b border-gray-800/50">
                  <p className="text-sm font-semibold text-gray-100">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-sm text-gray-400">{user?.email}</p>
                </div>
                
                <button
                  onClick={() => setShowUserMenu(false)}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white flex items-center transition-all duration-200"
                >
                  <User className="h-4 w-4 mr-3 text-red-400" />
                  Profile
                </button>
                
                <button
                  onClick={() => setShowUserMenu(false)}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/50 hover:text-white flex items-center transition-all duration-200"
                >
                  <Settings className="h-4 w-4 mr-3 text-red-400" />
                  Settings
                </button>
                
                <div className="border-t border-gray-800/50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-red-500/20 hover:text-red-400 flex items-center transition-all duration-200"
                  >
                    <LogOut className="h-4 w-4 mr-3 text-red-400" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close user menu */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  );
}
