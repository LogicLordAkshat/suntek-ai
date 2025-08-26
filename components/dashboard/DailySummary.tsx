'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { DailySummary as DailySummaryType } from '@/types';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Clock, Calendar, TrendingUp, CheckCircle } from 'lucide-react';
import { formatTime } from '@/lib/utils';

export function DailySummary() {
  const { token } = useAuth();
  const [summary, setSummary] = useState<DailySummaryType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchDailySummary();
  }, [token, selectedDate]);

  const fetchDailySummary = async () => {
    try {
      const response = await fetch(`/api/dashboard/stats?date=${selectedDate}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSummary(data.data.dailySummary || []);
      }
    } catch (error) {
      console.error('Error fetching daily summary:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalTimeToday = summary.reduce((sum, item) => sum + item.totalDuration, 0);
  const totalSessions = summary.reduce((sum, item) => sum + item.sessionCount, 0);

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Daily Summary</h3>
          <p className="text-sm text-gray-600">
            {new Date(selectedDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <Calendar className="h-5 w-5 text-gray-400" />
      </div>

      {/* Date Selector */}
      <div className="mb-6">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="input w-full"
        />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-primary-50 rounded-lg">
          <div className="text-2xl font-bold text-primary-600">
            {formatTime(totalTimeToday)}
          </div>
          <div className="text-sm text-primary-700">Total Time</div>
        </div>
        <div className="text-center p-3 bg-success-50 rounded-lg">
          <div className="text-2xl font-bold text-success-600">
            {totalSessions}
          </div>
          <div className="text-sm text-success-700">Sessions</div>
        </div>
      </div>

      {/* Task Breakdown */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Tasks Worked On</h4>
        
        {summary.length === 0 ? (
          <div className="text-center py-4 text-gray-500">
            <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No time tracked today</p>
          </div>
        ) : (
          summary.map((item) => (
            <div
              key={item.taskId}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <h5 className="text-sm font-medium text-gray-900 truncate">
                  {item.taskTitle}
                </h5>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`badge ${getStatusColor(item.taskStatus)}`}>
                    {item.taskStatus}
                  </span>
                  <span className="text-xs text-gray-500">
                    {item.sessionCount} session{item.sessionCount !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">
                  {formatTime(item.totalDuration)}
                </div>
                <div className="text-xs text-gray-500">
                  {Math.round((item.totalDuration / totalTimeToday) * 100)}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Productivity Insights */}
      {summary.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Productivity Insights</h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Most productive task:</span>
              <span className="font-medium text-gray-900">
                {summary.reduce((max, item) => 
                  item.totalDuration > max.totalDuration ? item : max
                ).taskTitle}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Average session length:</span>
              <span className="font-medium text-gray-900">
                {formatTime(Math.round(totalTimeToday / totalSessions))}
              </span>
            </div>
            
            {totalTimeToday >= 480 && (
              <div className="flex items-center space-x-2 text-success-600 text-sm">
                <CheckCircle className="h-4 w-4" />
                <span>Great job! You've worked for 8+ hours today.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'Completed':
      return 'text-success-600 bg-success-100';
    case 'In Progress':
      return 'text-primary-600 bg-primary-100';
    case 'Pending':
      return 'text-warning-600 bg-warning-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
}
