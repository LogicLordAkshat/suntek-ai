export interface User {
  _id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  isActive: boolean;
  lastLogin: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  estimated_time?: number; // in minutes
  tags: string[];
  is_active: boolean;
  completed_at?: string;
  ai_enhanced: boolean;
  created_at: string;
  updated_at: string;
}

export interface TimeLog {
  id: string;
  user_id: string;
  task_id: string;
  start_time: string;
  end_time?: string;
  duration?: number; // in seconds
  is_active: boolean;
  notes?: string;
  session_id: string;
  created_at: string;
  updated_at: string;
}

export interface TaskWithTimeLogs extends Task {
  totalTimeSpent: number;
  timeLogs: TimeLog[];
}

export interface DailySummary {
  taskId: string;
  taskTitle: string;
  taskStatus: string;
  totalDuration: number;
  sessionCount: number;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
  error?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  priority?: 'Low' | 'Medium' | 'High';
  dueDate?: Date;
  estimatedTime?: number;
  tags?: string[];
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: 'Pending' | 'In Progress' | 'Completed';
  priority?: 'Low' | 'Medium' | 'High';
  dueDate?: Date;
  estimatedTime?: number;
  tags?: string[];
}

export interface TimerState {
  isRunning: boolean;
  currentTaskId?: string;
  startTime?: Date;
  elapsedTime: number;
}

export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  totalTimeToday: number;
  tasksWorkedOnToday: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}
