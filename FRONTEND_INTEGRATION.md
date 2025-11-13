# Frontend-Backend Integration Guide

This document outlines how the Next.js frontend integrates with the backend API.

## Overview

The integration replaces all mock data with real API calls using NextAuth.js for authentication and custom API utility functions.

## Key Integration Points

### 1. Authentication Integration

#### Login (`/app/(auth)/login/page.tsx`)
- Uses `signIn()` from `next-auth/react`
- Authenticates with credentials provider
- Redirects to `/student` on successful login
- Shows error messages for failed authentication

```typescript
const result = await signIn('credentials', {
  email,
  password,
  redirect: false,
})
```

#### Register (`/app/(auth)/register/page.tsx`)
- Calls `/api/auth/register` endpoint via `authAPI.register()`
- Auto-logs in user after successful registration
- Redirects to student portal

### 2. Context Providers Integration

#### UserContext (`/context/userContext.tsx`)
- Fetches user profile from `/api/users/me`
- Uses `useSession()` hook to track authentication state
- Transforms API data to match frontend User interface
- Updates automatically when session changes

**API Integration:**
```typescript
const { user: userData } = await userAPI.getProfile()
```

**Data Transformation:**
- `userData.role` → lowercase role
- `userData.name` → `user_name`
- `userData.lessonsCompleted` → `stats.lessons`
- `userData.activities` → formatted with Arabic dates
- `userData.badges` → with icon components

#### CoursesContext (`/context/coursesContext.tsx`)
- Fetches courses from `/api/courses?published=true`
- Transforms API response to match frontend Course interface
- Updates when session changes

**API Integration:**
```typescript
const { courses: apiCourses } = await coursesAPI.getAll({ published: true })
```

**Data Transformation:**
- `course.teacher.user.name` → `teacher`
- `course.sequences` → `content` (units)
- `course.sequences[].lessons` → nested lessons array
- `course._count.enrollments` → `enrolled` boolean

#### ArticleContext (`/context/articleContext.tsx`)
- Fetches articles from `/api/articles`
- Transforms category to appropriate icon
- Calculates read time and views display

**API Integration:**
```typescript
const { articles: apiArticles } = await articlesAPI.getAll()
```

**Icon Mapping:**
- "رياضيات" → Calculator icon
- "علمية" / "كيمياء" → Beaker icon
- Default → BookOpen icon

### 3. API Utility (`/lib/api.ts`)

Centralized API client with the following modules:

#### Auth API
- `authAPI.register(data)` - Register new user

#### User API
- `userAPI.getProfile()` - Get current user profile
- `userAPI.updateProfile(data)` - Update user info

#### Courses API
- `coursesAPI.getAll(params)` - List courses with filters
- `coursesAPI.getById(id)` - Get course details
- `coursesAPI.create(data)` - Create new course
- `coursesAPI.update(id, data)` - Update course
- `coursesAPI.delete(id)` - Delete course
- `coursesAPI.enroll(id)` - Enroll in course
- `coursesAPI.checkEnrollment(id)` - Check enrollment status

#### Articles API
- `articlesAPI.getAll(params)` - List articles
- `articlesAPI.getById(id)` - Get article (increments view count)
- `articlesAPI.create(data)` - Create article
- `articlesAPI.update(id, data)` - Update article
- `articlesAPI.delete(id)` - Delete article

## Session Management

### SessionProvider
- Wraps application in `/app/layout.tsx`
- Provides session context to all components
- Enables `useSession()` hook usage

### Protected Routes
Routes can check authentication using:

```typescript
import { useSession } from 'next-auth/react'

const { data: session, status } = useSession()

if (status === 'loading') {
  return <Loader />
}

if (!session) {
  router.push('/login')
  return null
}
```

### Server-Side Session
For server components:

```typescript
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

const session = await getServerSession(authOptions)
```

## Error Handling

All API calls include error handling:

1. **Network Errors**: Caught and logged to console
2. **API Errors**: Error messages displayed to user in Arabic
3. **Validation Errors**: Form-level errors shown inline
4. **Auth Errors**: Redirect to login or show appropriate message

## Environment Variables

Required in `.env.local`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/elawj"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# App URL (for API client)
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Testing the Integration

### 1. Start the Development Server
```bash
cd nextapp
npm run dev
```

### 2. Setup Database
```bash
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

### 3. Test User Accounts
Use seeded accounts from `prisma/seed.ts`:

- **Student**: `student1@elawj.com` / `password123`
- **Student**: `student2@elawj.com` / `password123`
- **Teacher**: `teacher@elawj.com` / `password123`
- **Admin**: `admin@elawj.com` / `password123`

### 4. Test Registration
1. Go to `/register`
2. Fill form with new user details
3. Submit - should auto-login and redirect to `/student`

### 5. Test Login
1. Go to `/login`
2. Enter credentials from seed data
3. Submit - should redirect to appropriate portal

### 6. Test Student Portal
1. Login as student
2. Navigate to `/student` - should show dashboard with real user data
3. Go to `/student/courses` - should show courses from database
4. Click on a course - should show course details with sequences/lessons
5. Go to `/student/articles` - should show articles from database

## Data Flow

### Registration Flow
```
Register Form → authAPI.register() → /api/auth/register → 
Creates User in DB → signIn() → NextAuth → Session Created → 
Redirect to /student
```

### Login Flow
```
Login Form → signIn() → NextAuth Credentials Provider → 
Validates with DB → JWT Created → Session Established → 
Redirect based on role
```

### User Data Flow
```
Component Loads → useSession() → Session Available → 
UserContext useEffect → userAPI.getProfile() → 
/api/users/me → Returns User with Relations → 
Transform Data → Update State → Components Re-render
```

### Courses Data Flow
```
Student Portal Loads → CoursesContext useEffect → 
coursesAPI.getAll() → /api/courses?published=true → 
Returns Courses with Teacher/Sequences → Transform Data → 
Update State → Courses Page Renders
```

## Next Steps

1. **Implement File Uploads**
   - Add Cloudinary/S3 integration
   - Update course/article creation to upload images
   - Add profile picture upload

2. **Add Real-time Features**
   - Socket.io for notifications
   - Live enrollment updates
   - Real-time progress tracking

3. **Enhance Error Handling**
   - Toast notifications for errors
   - Retry logic for failed requests
   - Offline detection and queuing

4. **Add Loading States**
   - Skeleton loaders for content
   - Progress indicators for uploads
   - Optimistic UI updates

5. **Implement Caching**
   - SWR or React Query for data fetching
   - Cache invalidation strategies
   - Optimistic updates

6. **Complete Teacher Portal**
   - Course creation/management
   - Student progress tracking
   - Analytics dashboard

7. **Complete Admin Portal**
   - User management
   - Content moderation
   - System analytics

## Troubleshooting

### "Session is null" Error
- Ensure `DATABASE_URL` is set correctly
- Check that Prisma migrations are applied
- Verify `NEXTAUTH_SECRET` is configured

### "Failed to fetch" Errors
- Confirm API routes exist
- Check browser console for CORS issues
- Verify `NEXT_PUBLIC_APP_URL` matches dev server

### "Unauthorized" Errors
- Check session is valid with `useSession()`
- Verify API route has correct auth checks
- Ensure JWT secret matches between auth and API

### Data Not Updating
- Check useEffect dependencies
- Verify session changes trigger re-fetch
- Look for state update bugs in contexts

## API Documentation Reference

See `BACKEND_README.md` for complete API endpoint documentation.
