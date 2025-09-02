import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// PUT - Update a time log (stop timer)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const supabase = createServerClient();

    const timeLogId = params.id;
    const updateData = await request.json();
    
    // Ensure the time log belongs to the user
    const { data: existingTimeLog, error: fetchError } = await supabase
      .from('time_logs')
      .select('user_id, start_time')
      .eq('id', timeLogId)
      .single();

    if (fetchError || existingTimeLog.user_id !== session.user.id) {
      return NextResponse.json(
        { error: 'Time log not found or access denied' },
        { status: 404 }
      );
    }

    // Calculate duration if end_time is provided
    let duration = updateData.duration;
    if (updateData.end_time && !duration) {
      const startTime = new Date(existingTimeLog.start_time);
      const endTime = new Date(updateData.end_time);
      duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000); // in seconds
    }

    const { data: timeLog, error } = await supabase
      .from('time_logs')
      .update({
        ...updateData,
        duration,
        updated_at: new Date().toISOString(),
      })
      .eq('id', timeLogId)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(timeLog);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a time log
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const supabase = createServerClient();

    const timeLogId = params.id;
    
    // Ensure the time log belongs to the user
    const { data: existingTimeLog, error: fetchError } = await supabase
      .from('time_logs')
      .select('user_id')
      .eq('id', timeLogId)
      .single();

    if (fetchError || existingTimeLog.user_id !== session.user.id) {
      return NextResponse.json(
        { error: 'Time log not found or access denied' },
        { status: 404 }
      );
    }

    // Soft delete by setting is_active to false
    const { error } = await supabase
      .from('time_logs')
      .update({ 
        is_active: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', timeLogId);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Time log deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

