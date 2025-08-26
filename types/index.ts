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
  _id: string;
  user: string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: Date;
  estimatedTime?: number; // in minutes
  tags: string[];
  isActive: boolean;
  completedAt?: Date;
  aiGeneratedTitle?: string;
  aiGeneratedDescription?: string;
  originalInput?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeLog {
  _id: string;
  user: string;
  task: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in minutes
  isActive: boolean;
  notes?: string;
  sessionId: string;
  createdAt: Date;
  updatedAt: Date;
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
