'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Task, TimerState } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Play, Square, Clock, Target } from 'lucide-react';
import { formatTime } from '@/lib/utils';

export function TimeTracker() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [timerState, setTimerState] = useState<TimerState>({
    isRunning: false,
    currentTaskId: undefined,
    startTime: undefined,
    elapsedTime: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  useEffect(() => {
    fetchTasks();
  }, [token]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timerState.isRunning && timerState.startTime) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - timerState.startTime!.getTime()) / 1000);
        setTimerState(prev => ({ ...prev, elapsedTime: elapsed }));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState.isRunning, timerState.startTime]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setTasks(data.data.filter((task: Task) => task.status !== 'Completed'));
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startTimer = async () => {
    if (!selectedTaskId) return;

    try {
      const response = await fetch('/api/timelogs', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          taskId: selectedTaskId,
          action: 'start'
        })
      });

      if (response.ok) {
        setTimerState({
          isRunning: true,
          currentTaskId: selectedTaskId,
          startTime: new Date(),
          elapsedTime: 0
        });
      }
    } catch (error) {
      console.error('Error starting timer:', error);
    }
  };

  const stopTimer = async () => {
    if (!timerState.currentTaskId) return;

    try {
      const response = await fetch('/api/timelogs', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          taskId: timerState.currentTaskId,
          action: 'stop'
        })
      });

      if (response.ok) {
        setTimerState({
          isRunning: false,
          currentTaskId: undefined,
          startTime: undefined,
          elapsedTime: 0
        });
        setSelectedTaskId('');
        // Refresh tasks to update status
        fetchTasks();
      }
    } catch (error) {
      console.error('Error stopping timer:', error);
    }
  };

  const getCurrentTask = () => {
    return tasks.find(task => task._id === timerState.currentTaskId);
  };

  const formatElapsedTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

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
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Time Tracker
        </h3>
        <p className="text-sm text-gray-600">
          Track time spent on your tasks
        </p>
      </div>

      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="text-4xl font-mono font-bold text-primary-600 mb-2">
          {formatElapsedTime(timerState.elapsedTime)}
        </div>
        <div className="text-sm text-gray-500">
          {timerState.isRunning ? 'Timer is running...' : 'Timer is stopped'}
        </div>
      </div>

      {/* Task Selection */}
      {!timerState.isRunning && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Task
          </label>
          <select
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.target.value)}
            className="input w-full"
          >
            <option value="">Choose a task...</option>
            {tasks.map((task) => (
              <option key={task._id} value={task._id}>
                {task.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Current Task Info */}
      {timerState.isRunning && getCurrentTask() && (
        <div className="mb-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-900">
              Currently tracking:
            </span>
          </div>
          <p className="text-primary-800 font-medium mt-1">
            {getCurrentTask()?.title}
          </p>
        </div>
      )}

      {/* Timer Controls */}
      <div className="flex space-x-3">
        {!timerState.isRunning ? (
          <Button
            onClick={startTimer}
            disabled={!selectedTaskId}
            className="flex-1 btn-primary"
            leftIcon={<Play className="h-4 w-4" />}
          >
            Start Timer
          </Button>
        ) : (
          <Button
            onClick={stopTimer}
            className="flex-1 btn-danger"
            leftIcon={<Square className="h-4 w-4" />}
          >
            Stop Timer
          </Button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {tasks.length}
            </div>
            <div className="text-sm text-gray-600">Active Tasks</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {tasks.filter(t => t.status === 'In Progress').length}
            </div>
            <div className="text-sm text-gray-600">In Progress</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
