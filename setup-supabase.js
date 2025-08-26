const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase credentials
const supabaseUrl = 'https://buzwpmgqtofjyxcrqxrj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1endwbWdxdG9manl4Y3JxeHJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMzE2MDYsImV4cCI6MjA3MTgwNzYwNn0.zkucLlsdf987kjM5jU-Of4wbVkYgMwgGpVJra4rOPI4';

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// SQL commands to create tables
const setupSQL = `
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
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

-- Create policies
DROP POLICY IF EXISTS "Users can view own profile" ON users;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON users;
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON users;
CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can view own tasks" ON tasks;
CREATE POLICY "Users can view own tasks" ON tasks FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own tasks" ON tasks;
CREATE POLICY "Users can insert own tasks" ON tasks FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own tasks" ON tasks;
CREATE POLICY "Users can update own tasks" ON tasks FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own tasks" ON tasks;
CREATE POLICY "Users can delete own tasks" ON tasks FOR DELETE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own time logs" ON time_logs;
CREATE POLICY "Users can view own time logs" ON time_logs FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own time logs" ON time_logs;
CREATE POLICY "Users can insert own time logs" ON time_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own time logs" ON time_logs;
CREATE POLICY "Users can update own time logs" ON time_logs FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own time logs" ON time_logs;
CREATE POLICY "Users can delete own time logs" ON time_logs FOR DELETE USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_time_logs_user_id ON time_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_time_logs_task_id ON time_logs(task_id);
CREATE INDEX IF NOT EXISTS idx_time_logs_start_time ON time_logs(start_time);
`;

async function setupDatabase() {
  try {
    console.log('🚀 Setting up Supabase database...');
    
    // Execute SQL commands
    const { data, error } = await supabase.rpc('exec_sql', { sql: setupSQL });
    
    if (error) {
      console.log('⚠️  Note: Some SQL commands may need to be run manually in Supabase dashboard');
      console.log('📋 Please copy and paste this SQL into your Supabase SQL Editor:');
      console.log('\n' + setupSQL);
    } else {
      console.log('✅ Database setup completed successfully!');
    }
    
    console.log('\n🎉 Setup complete! You can now:');
    console.log('1. Run: npm run dev');
    console.log('2. Open: http://localhost:3000');
    console.log('3. Sign up for a new account');
    
  } catch (error) {
    console.error('❌ Error during setup:', error.message);
    console.log('\n📋 Please run this SQL manually in your Supabase SQL Editor:');
    console.log('\n' + setupSQL);
  }
}

// Create .env.local file
function createEnvFile() {
  const envContent = `NEXT_PUBLIC_SUPABASE_URL=https://buzwpmgqtofjyxcrqxrj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1endwbWdxdG9manl4Y3JxeHJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMzE2MDYsImV4cCI6MjA3MTgwNzYwNn0.zkucLlsdf987kjM5jU-Of4wbVkYgMwgGpVJra4rOPI4
NODE_ENV=development`;

  try {
    fs.writeFileSync('.env.local', envContent);
    console.log('✅ Created .env.local file');
  } catch (error) {
    console.error('❌ Error creating .env.local:', error.message);
    console.log('\n📝 Please create .env.local manually with this content:');
    console.log('\n' + envContent);
  }
}

// Run setup
console.log('🔧 Suntekai Task Tracker - Supabase Setup');
console.log('==========================================\n');

createEnvFile();
setupDatabase();
