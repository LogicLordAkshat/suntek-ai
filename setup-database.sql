-- Suntekai Task Tracker Database Setup
-- Run this in your Supabase SQL Editor

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date TIMESTAMP WITH TIME ZONE,
  estimated_time INTEGER,
  tags TEXT[],
  is_active BOOLEAN DEFAULT true,
  completed_at TIMESTAMP WITH TIME ZONE,
  ai_enhanced BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create time_logs table
CREATE TABLE IF NOT EXISTS time_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE,
  duration INTEGER,
  is_active BOOLEAN DEFAULT true,
  notes TEXT,
  session_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for users table (disabled for custom auth)
-- DROP POLICY IF EXISTS "Users can view own profile" ON users;
-- CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);

-- DROP POLICY IF EXISTS "Users can update own profile" ON users;
-- CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- DROP POLICY IF EXISTS "Users can insert own profile" ON users;
-- CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Create policies for tasks table (disabled for custom auth)
-- DROP POLICY IF EXISTS "Users can view own tasks" ON tasks;
-- CREATE POLICY "Users can view own tasks" ON tasks FOR SELECT USING (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can insert own tasks" ON tasks;
-- CREATE POLICY "Users can insert own tasks" ON tasks FOR INSERT WITH CHECK (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can update own tasks" ON tasks;
-- CREATE POLICY "Users can update own tasks" ON tasks FOR UPDATE USING (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can delete own tasks" ON tasks;
-- CREATE POLICY "Users can delete own tasks" ON tasks FOR DELETE USING (auth.uid() = user_id);

-- Create policies for time_logs table (disabled for custom auth)
-- DROP POLICY IF EXISTS "Users can view own time logs" ON time_logs;
-- CREATE POLICY "Users can view own time logs" ON time_logs FOR SELECT USING (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can insert own time logs" ON time_logs;
-- CREATE POLICY "Users can insert own time logs" ON time_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can update own time logs" ON time_logs;
-- CREATE POLICY "Users can update own time logs" ON time_logs FOR UPDATE USING (auth.uid() = user_id);

-- DROP POLICY IF EXISTS "Users can delete own time logs" ON time_logs;
-- CREATE POLICY "Users can delete own time logs" ON time_logs FOR DELETE USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_time_logs_user_id ON time_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_time_logs_task_id ON time_logs(task_id);
CREATE INDEX IF NOT EXISTS idx_time_logs_start_time ON time_logs(start_time);

-- Insert some sample data for testing (optional)
-- INSERT INTO users (id, email, username) VALUES 
--   ('00000000-0000-0000-0000-000000000001', 'demo@example.com', 'demo_user');

-- INSERT INTO tasks (user_id, title, description, priority, tags) VALUES 
--   ('00000000-0000-0000-0000-000000000001', 'Welcome Task', 'This is your first task!', 'medium', ARRAY['welcome', 'getting-started']);

-- Success message
SELECT 'Database setup completed successfully! You can now use the Suntekai Task Tracker application.' as message;
