# 🚀 Deployment Guide

## Vercel Deployment (Recommended)

### 1. Prepare for Deployment
```bash
# Ensure all dependencies are installed
npm install

# Build the project locally to check for errors
npm run build
```

### 2. Environment Variables Setup
In your Vercel dashboard, add these environment variables:

```env
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-secret-key-here
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

### 3. Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Link to existing project or create new
# - Confirm build settings
# - Add environment variables
```

### 4. Update Supabase Settings
1. Go to your Supabase project settings
2. Add your Vercel domain to allowed origins
3. Update any CORS settings if needed

## Alternative Deployment Options

### Netlify
```bash
# Build command
npm run build

# Publish directory
out

# Environment variables
# Add the same variables as Vercel
```

### Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### DigitalOcean App Platform
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set run command: `npm start`
4. Add environment variables

## Database Setup for Production

### 1. Supabase Production Setup
```sql
-- Run this in your Supabase SQL editor
-- (Copy from setup-database.sql)

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_logs ENABLE ROW LEVEL SECURITY;

-- Create policies (optional for custom auth)
-- Since we're using NextAuth, we handle auth in the API layer
```

### 2. Environment Variables for Production
```env
# Production URLs
NEXTAUTH_URL=https://your-domain.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Generate a secure secret
NEXTAUTH_SECRET=$(openssl rand -base64 32)
```

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test user login
- [ ] Test task creation
- [ ] Test AI enhancement
- [ ] Test timer functionality
- [ ] Test daily summary
- [ ] Check mobile responsiveness
- [ ] Verify all API endpoints work
- [ ] Test error handling
- [ ] Check console for errors

## Monitoring and Maintenance

### 1. Vercel Analytics
- Enable Vercel Analytics in dashboard
- Monitor performance and errors

### 2. Supabase Monitoring
- Check database performance
- Monitor API usage
- Set up alerts for errors

### 3. Error Tracking
Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for usage stats

## Troubleshooting

### Common Issues

1. **Authentication not working**
   - Check NEXTAUTH_URL matches your domain
   - Verify NEXTAUTH_SECRET is set
   - Check Supabase keys are correct

2. **Database connection issues**
   - Verify Supabase URL and keys
   - Check if database is accessible
   - Ensure tables are created

3. **Build failures**
   - Check for TypeScript errors
   - Verify all dependencies are installed
   - Check environment variables

4. **API errors**
   - Check server logs in Vercel dashboard
   - Verify API routes are working
   - Check database permissions

### Debug Commands
```bash
# Check build locally
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Check for linting errors
npm run lint

# Test API endpoints locally
curl http://localhost:3000/api/tasks
```

## Performance Optimization

### 1. Next.js Optimizations
- Enable static generation where possible
- Use dynamic imports for heavy components
- Optimize images with next/image

### 2. Database Optimizations
- Add proper indexes
- Use connection pooling
- Optimize queries

### 3. CDN and Caching
- Vercel automatically provides CDN
- Enable caching for static assets
- Use Supabase caching for queries

## Security Considerations

### 1. Environment Variables
- Never commit .env files
- Use different secrets for production
- Rotate secrets regularly

### 2. Database Security
- Use Row Level Security policies
- Limit database access
- Monitor for suspicious activity

### 3. API Security
- Validate all inputs
- Rate limit API endpoints
- Use HTTPS in production

## Backup and Recovery

### 1. Database Backups
- Supabase provides automatic backups
- Export data regularly
- Test restore procedures

### 2. Code Backups
- Use Git for version control
- Tag releases
- Keep deployment history

## Scaling Considerations

### 1. Database Scaling
- Monitor query performance
- Add indexes as needed
- Consider read replicas

### 2. Application Scaling
- Vercel handles auto-scaling
- Monitor function execution time
- Optimize cold starts

### 3. Cost Optimization
- Monitor Supabase usage
- Optimize API calls
- Use caching effectively
