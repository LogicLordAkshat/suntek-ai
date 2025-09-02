import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    // Get the user from the request
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    // Get start and end of the specified date
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    // Get tasks count
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('id, status, completed_at')
      .eq('user_id', user.id)
      .eq('is_active', true);

    if (tasksError) {
      return NextResponse.json(
        { error: tasksError.message },
        { status: 500 }
      );
    }

    // Get time logs for the specified date
    const { data: timeLogs, error: timeLogsError } = await supabase
      .from('time_logs')
      .select('duration, start_time, end_time')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .gte('start_time', startOfDay.toISOString())
      .lte('start_time', endOfDay.toISOString());

    if (timeLogsError) {
      return NextResponse.json(
        { error: timeLogsError.message },
        { status: 500 }
      );
    }

    // Calculate stats
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
    const totalTimeToday = timeLogs.reduce((sum, log) => sum + (log.duration || 0), 0);

    // Calculate daily summary
    const dailySummary = await calculateDailySummary(supabase, user.id, date);

    const stats = {
      totalTasks,
      completedTasks,
      inProgressTasks,
      totalTimeToday,
      dailySummary
    };

    return NextResponse.json({ data: stats });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function calculateDailySummary(supabase: any, userId: string, date: string) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // Get time logs with task information for the specified date
  const { data: timeLogs, error } = await supabase
    .from('time_logs')
    .select(`
      duration,
      start_time,
      end_time,
      tasks (
        id,
        title,
        status
      )
    `)
    .eq('user_id', userId)
    .eq('is_active', true)
    .gte('start_time', startOfDay.toISOString())
    .lte('start_time', endOfDay.toISOString());

  if (error) {
    console.error('Error fetching daily summary:', error);
    return [];
  }

  // Group by task and calculate totals
  const taskSummary = new Map();
  
  timeLogs.forEach((log: any) => {
    const taskId = log.tasks.id;
    const taskTitle = log.tasks.title;
    const taskStatus = log.tasks.status;
    const duration = log.duration || 0;

    if (!taskSummary.has(taskId)) {
      taskSummary.set(taskId, {
        taskId,
        taskTitle,
        taskStatus,
        totalDuration: 0,
        sessionCount: 0
      });
    }

    const summary = taskSummary.get(taskId);
    summary.totalDuration += duration;
    summary.sessionCount += 1;
  });

  return Array.from(taskSummary.values());
}

