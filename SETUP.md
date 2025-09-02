# Quick Setup Guide

## The "Loading..." Issue Fix

If you're seeing "Loading..." and authentication is not working, follow these steps:

### 1. Create Environment File

Create a `.env.local` file in your project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://buzwpmgqtofjyxcrqxrj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1endwbWdxdG9manl4Y3JxeHJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMzE2MDYsImV4cCI6MjA3MTgwNzYwNn0.zkucLlsdf987kjM5jU-Of4wbVkYgMwgGpVJra4rOPI4
NODE_ENV=development
```

### 2. Set Up Database

Run the SQL commands from `setup-database.sql` in your Supabase SQL Editor:

1. Go to [supabase.com](https://supabase.com)
2. Create a new project or use the existing one
3. Go to SQL Editor
4. Copy and paste the contents of `setup-database.sql`
5. Run the SQL

### 3. Restart Development Server

```bash
npm run dev
```

### 4. Test Authentication

1. Go to http://localhost:3000
2. You should see the login/signup form
3. Create a new account or use test credentials:
   - Email: `demo@suntekai.com`
   - Password: `demo123`

### 5. If Still Having Issues

Check the browser console for error messages. The app now includes debugging information to help identify the problem.

## Alternative: Use Demo Mode

If you want to test the app without setting up Supabase, you can modify the code to use mock data by commenting out the Supabase provider in `app/layout.tsx`.

