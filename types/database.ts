export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          username: string;
          first_name: string | null;
          last_name: string | null;
          avatar_url: string | null;
          is_active: boolean;
          last_login: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          username: string;
          first_name?: string | null;
          last_name?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
          last_login?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          username?: string;
          first_name?: string | null;
          last_name?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
          last_login?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      tasks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          status: 'pending' | 'in_progress' | 'completed';
          priority: 'low' | 'medium' | 'high';
          due_date: string | null;
          estimated_time: number | null;
          tags: string[] | null;
          is_active: boolean;
          completed_at: string | null;
          ai_enhanced: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          status?: 'pending' | 'in_progress' | 'completed';
          priority?: 'low' | 'medium' | 'high';
          due_date?: string | null;
          estimated_time?: number | null;
          tags?: string[] | null;
          is_active?: boolean;
          completed_at?: string | null;
          ai_enhanced?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string | null;
          status?: 'pending' | 'in_progress' | 'completed';
          priority?: 'low' | 'medium' | 'high';
          due_date?: string | null;
          estimated_time?: number | null;
          tags?: string[] | null;
          is_active?: boolean;
          completed_at?: string | null;
          ai_enhanced?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      time_logs: {
        Row: {
          id: string;
          user_id: string;
          task_id: string;
          start_time: string;
          end_time: string | null;
          duration: number | null;
          is_active: boolean;
          notes: string | null;
          session_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          task_id: string;
          start_time: string;
          end_time?: string | null;
          duration?: number | null;
          is_active?: boolean;
          notes?: string | null;
          session_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          task_id?: string;
          start_time?: string;
          end_time?: string | null;
          duration?: number | null;
          is_active?: boolean;
          notes?: string | null;
          session_id?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

export type User = Database['public']['Tables']['users']['Row'];
export type Task = Database['public']['Tables']['tasks']['Row'];
export type TimeLog = Database['public']['Tables']['time_logs']['Row'];

export type UserInsert = Database['public']['Tables']['users']['Insert'];
export type TaskInsert = Database['public']['Tables']['tasks']['Insert'];
export type TimeLogInsert = Database['public']['Tables']['time_logs']['Insert'];

export type UserUpdate = Database['public']['Tables']['users']['Update'];
export type TaskUpdate = Database['public']['Tables']['tasks']['Update'];
export type TimeLogUpdate = Database['public']['Tables']['time_logs']['Update'];
