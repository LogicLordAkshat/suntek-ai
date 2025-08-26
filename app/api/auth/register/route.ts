import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { email, password, username } = await request.json();
    const supabase = createServerClient();

    // Sign up the user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    // Create user profile in our users table
    if (data.user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: data.user.id,
            email,
            username,
            is_active: true,
          },
        ]);

      if (profileError) {
        console.error('Error creating user profile:', profileError);
        // Don't fail the registration if profile creation fails
        // The user can still sign in and we can retry profile creation
      }
    }

    return NextResponse.json({
      message: 'Registration successful! Please check your email for confirmation.',
      user: data.user,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
