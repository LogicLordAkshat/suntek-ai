'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { DashboardStats } from '@/types';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Calendar,
  Play,
  Pause
} from 'lucide-react';
import { formatTime } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function DashboardOverview() {
  const { token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setStats(data.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchStats();
    }
  }, [token]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: CheckCircle,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500/30'
    },
    {
      title: 'Completed Today',
      value: stats.completedTasks,
      icon: CheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30'
    },
    {
      title: 'Time Tracked Today',
      value: formatTime(stats.totalTimeToday),
      icon: Clock,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/30'
    },
    {
      title: 'Tasks in Progress',
      value: stats.inProgressTasks,
      icon: Play,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/30'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-gradient mb-3">
          Dashboard Overview
        </h2>
        <p className="text-gray-400 text-lg">
          Track your productivity and manage tasks efficiently
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} variant="hover" className="p-6 border-2 border-transparent hover:border-opacity-100" style={{ borderColor: stat.borderColor }}>
            <div className="flex items-center">
              <div className={`p-4 rounded-2xl ${stat.bgColor} border ${stat.borderColor}`}>
                <stat.icon className={`h-7 w-7 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-100">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="glass" className="p-6 bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/30">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Play className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-red-300 mb-2">
              Start Working
            </h3>
            <p className="text-red-400 text-sm mb-6">
              Begin tracking time on your next task
            </p>
            <Button variant="primary" size="sm" className="w-full">
              Start Timer
            </Button>
          </div>
        </Card>

        <Card variant="glass" className="p-6 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-green-300 mb-2">
              Create Task
            </h3>
            <p className="text-green-400 text-sm mb-6">
              Add a new task to your list
            </p>
            <Button variant="success" size="sm" className="w-full">
              New Task
            </Button>
          </div>
        </Card>

        <Card variant="glass" className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/30">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-blue-300 mb-2">
              View Reports
            </h3>
            <p className="text-blue-400 text-sm mb-6">
              Check your productivity analytics
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              View Reports
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
