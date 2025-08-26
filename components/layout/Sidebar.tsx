'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Clock, 
  BarChart3, 
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Tasks', href: '/dashboard/tasks', icon: CheckSquare },
  { name: 'Time Tracking', href: '/dashboard/tracking', icon: Clock },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:w-64 lg:glass-effect lg:border-r lg:border-gray-800/50">
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-800/50">
        <h1 className="text-xl font-bold text-gradient">
          Suntekai
        </h1>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-gray-800/50 transition-all duration-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-300 border border-red-500/30 shadow-lg shadow-red-500/20'
                  : 'text-gray-300 hover:bg-gray-800/50 hover:text-red-300 hover:border hover:border-gray-700/50'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0 transition-all duration-200',
                  isActive ? 'text-red-400' : 'text-gray-400 group-hover:text-red-400'
                )}
              />
              {!isCollapsed && item.name}
            </Link>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-800/50">
        <Button className="w-full btn-primary btn-md" leftIcon={<Plus className="h-4 w-4" />}>
          {!isCollapsed && 'New Task'}
        </Button>
      </div>
    </div>
  );
}
