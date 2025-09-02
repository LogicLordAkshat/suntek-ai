# 🚀 Suntekai Task Tracker

A full-stack task and time tracking application built with Next.js, NextAuth.js, and Supabase. Features AI-powered task enhancement, real-time time tracking, and comprehensive productivity analytics.

## ✨ Features

### 🔐 Authentication
- **Secure Authentication**: NextAuth.js with credentials provider
- **User Registration & Login**: Email/password authentication with bcrypt hashing
- **Protected Routes**: All user data is isolated and secure
- **Session Management**: JWT-based stateless sessions

### 📋 Task Management
- **CRUD Operations**: Create, read, update, and delete tasks
- **AI Task Enhancement**: Natural language input gets enhanced with AI
  - Example: "follow up with designer" → "Follow up with UI Designer" with structured description
- **Task Status**: Pending, In Progress, Completed
- **Priority Levels**: Low, Medium, High
- **Due Dates & Tags**: Organize tasks with dates and custom tags
- **Search & Filter**: Find tasks by title, description, or tags

### ⏱️ Real-Time Time Tracking
- **Start/Stop Timer**: Real-time timer for each task
- **Session Tracking**: Each timer session is logged with start/end times
- **Elapsed Time Display**: Live countdown while timer is active
- **Time Logs**: View all time tracking sessions
- **Total Time Calculation**: See total time spent on each task

### 📊 Daily Summary & Analytics
- **Daily Overview**: Summary of tasks worked on today
- **Time Statistics**: Total time tracked and session count
- **Task Breakdown**: Time spent per task with percentages
- **Productivity Insights**: Most productive task, average session length
- **Date Navigation**: View summaries for any date

### 🤖 AI Features
- **Natural Language Processing**: Convert casual input to structured tasks
- **Smart Enhancement**: Auto-generate titles, descriptions, and tags
- **Priority Detection**: Automatically detect urgency from keywords
- **Context Awareness**: Understands common task patterns

## 🛠️ Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons
- **NextAuth.js**: Authentication library

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **Supabase**: PostgreSQL database with real-time features
- **bcryptjs**: Password hashing
- **JWT**: Session management

### Database
- **PostgreSQL**: Via Supabase
- **Row Level Security**: Data isolation
- **Real-time subscriptions**: Live updates

## 🚀 Live Demo

**🔗 [Live Demo Link](https://suntekai-task-tracker.vercel.app)**

### Test Credentials
- **Email**: `demo@example.com`
- **Password**: `demo123`

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/suntekai-task-tracker.git
cd suntekai-task-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:

```env
# NextAuth.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

### 4. Database Setup
Run the SQL script in your Supabase SQL editor:

```bash
# Copy the contents of setup-database.sql and run in Supabase
```

### 5. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🏗️ Project Structure

```
suntekai-task-tracker/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── tasks/         # Task CRUD operations
│   │   ├── timelogs/      # Time tracking endpoints
│   │   ├── ai/            # AI enhancement API
│   │   └── dashboard/     # Analytics endpoints
│   ├── auth/              # Authentication pages
│   └── page.tsx           # Main dashboard
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard components
│   ├── tasks/             # Task management components
│   ├── timetracking/      # Time tracking components
│   ├── ui/                # Reusable UI components
│   └── providers/         # Context providers
├── lib/                   # Utility libraries
│   ├── auth.ts            # NextAuth configuration
│   ├── supabase.ts        # Supabase client setup
│   └── utils.ts           # Helper functions
├── types/                 # TypeScript type definitions
└── setup-database.sql     # Database schema
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Tasks
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/[id]` - Update task
- `DELETE /api/tasks/[id]` - Delete task

### Time Tracking
- `GET /api/timelogs` - Get user's time logs
- `POST /api/timelogs` - Start timer session
- `PUT /api/timelogs/[id]` - Stop timer session
- `DELETE /api/timelogs/[id]` - Delete time log

### AI Enhancement
- `POST /api/ai/enhance-task` - Enhance task with AI

### Analytics
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🎯 Key Features Implementation

### 1. Authentication System
- **NextAuth.js** with credentials provider
- **bcryptjs** for secure password hashing
- **JWT sessions** for stateless authentication
- **Protected API routes** with session validation

### 2. AI Task Enhancement
- **Natural language processing** for task input
- **Rule-based enhancement** with pattern recognition
- **Smart suggestions** for titles, descriptions, and tags
- **Priority detection** from keywords

### 3. Real-Time Time Tracking
- **Web-based timer** with JavaScript intervals
- **Session management** with start/stop functionality
- **Database persistence** for all time logs
- **Live updates** with real-time display

### 4. Daily Summary
- **Date-based filtering** for time logs
- **Aggregate calculations** for total time and sessions
- **Task breakdown** with percentages
- **Productivity insights** and analytics

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Static site deployment
- **Railway**: Full-stack deployment
- **DigitalOcean**: VPS deployment

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Task creation, editing, and deletion
- [ ] AI task enhancement
- [ ] Timer start/stop functionality
- [ ] Daily summary display
- [ ] Search and filter features
- [ ] Responsive design on mobile

### Test Scenarios
1. **Create Account**: Register with email/password
2. **Add Task**: Use both manual and AI enhancement
3. **Track Time**: Start timer, work for a few minutes, stop
4. **View Summary**: Check daily summary for time logged
5. **Search Tasks**: Filter by status, priority, or search term

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure session management
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Proper cross-origin setup
- **Environment Variables**: Sensitive data protection

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive grid layouts
- **Desktop Enhancement**: Full feature set on larger screens
- **Touch-Friendly**: Large buttons and touch targets

## 🎨 UI/UX Features

- **Dark Theme**: Modern dark interface
- **Gradient Backgrounds**: Beautiful visual design
- **Smooth Animations**: CSS transitions and transforms
- **Loading States**: User feedback during operations
- **Error Handling**: Clear error messages
- **Success Feedback**: Confirmation of actions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **Supabase** for the backend-as-a-service platform
- **Vercel** for deployment platform
- **Tailwind CSS** for the utility-first CSS framework

---

**Built with ❤️ for productivity and time management**