# Quick Start Guide - Backend Integration

## 🎯 What Was Done

The frontend has been fully integrated with the backend API. All mock data has been replaced with real database calls.

## ⚡ Quick Start (5 minutes)

### Option 1: Automated Setup
```bash
cd nextapp
./test-integration.sh
npm run dev
```

### Option 2: Manual Setup
```bash
cd nextapp

# 1. Setup environment
cp .env.example .env.local
# Edit .env.local with your database URL and secret

# 2. Install & setup
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed

# 3. Start server
npm run dev
```

## 🔑 Test Accounts

| Email | Password | Role |
|-------|----------|------|
| student1@elawj.com | password123 | Student |
| teacher@elawj.com | password123 | Teacher |
| admin@elawj.com | password123 | Admin |

## 🧪 Test the Integration

1. **Go to login**: http://localhost:3000/login
2. **Login** with student1@elawj.com / password123
3. **Check** that real user data loads (not mock data)
4. **Navigate** to courses - should show courses from database
5. **Navigate** to articles - should show articles from database

## ✅ What's Integrated

- ✅ **Authentication**: Login/Register with NextAuth.js
- ✅ **User Profile**: Real data from `/api/users/me`
- ✅ **Courses**: Real data from `/api/courses`
- ✅ **Articles**: Real data from `/api/articles`
- ✅ **Session Management**: Auto-updates on auth changes
- ✅ **Error Handling**: User-friendly Arabic messages

## 📁 Key Files

### New Files
- `src/lib/api.ts` - API client functions
- `test-integration.sh` - Automated test script
- `INTEGRATION_SUMMARY.md` - Detailed summary
- `FRONTEND_INTEGRATION.md` - Integration docs

### Updated Files
- `src/context/userContext.tsx` - Uses `/api/users/me`
- `src/context/coursesContext.tsx` - Uses `/api/courses`
- `src/context/articleContext.tsx` - Uses `/api/articles`
- `src/app/(auth)/login/page.tsx` - Uses NextAuth signIn()
- `src/app/(auth)/register/page.tsx` - Uses `/api/auth/register`

## 🔍 Verify Integration

### Check User Context
```typescript
// In any component
import { useUser } from '@/context/userContext'

const { user, loading, error } = useUser()
console.log(user) // Should show real DB data, not mock
```

### Check Courses Context
```typescript
import { useCourse } from '@/context/coursesContext'

const { courses } = useCourse()
console.log(courses) // Should show courses from DB
```

### Check Session
```typescript
import { useSession } from 'next-auth/react'

const { data: session } = useSession()
console.log(session?.user) // Should show logged-in user
```

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql -U postgres -c "SELECT version();"
```

### Migration Errors
```bash
# Reset database
npx prisma migrate reset

# Reapply migrations
npx prisma migrate dev
```

### Session Not Working
1. Check `NEXTAUTH_SECRET` is set in `.env.local`
2. Verify `NEXTAUTH_URL` matches your dev server
3. Clear browser cookies and try again

### API Calls Failing
1. Check `NEXT_PUBLIC_APP_URL` in `.env.local`
2. Verify API routes exist in `src/app/api/`
3. Check browser DevTools Network tab for errors

## 📊 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js Frontend                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │  Login Page  │───▶│   NextAuth   │───▶│   Session    │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │ UserContext  │───▶│   API Client │───▶│ /api/users/me│  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                 │             │
│  ┌──────────────┐    ┌──────────────┐         │             │
│  │CoursesContext│───▶│   API Client │─────────┤             │
│  └──────────────┘    └──────────────┘         │             │
│                                                 │             │
│  ┌──────────────┐    ┌──────────────┐         │             │
│  │ArticleContext│───▶│   API Client │─────────┤             │
│  └──────────────┘    └──────────────┘         │             │
│                                                 ▼             │
├─────────────────────────────────────────────────────────────┤
│                      API Routes                               │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  /api/auth/[...nextauth]    ←─────────────────────┐         │
│  /api/auth/register         ←───┐                 │         │
│  /api/users/me              ←───┼─────────────────┤         │
│  /api/courses               ←───┼─────────────────┤         │
│  /api/articles              ←───┼─────────────────┤         │
│                                 │                 │         │
│                                 ▼                 ▼         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Prisma ORM                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                                 │                            │
└─────────────────────────────────┼────────────────────────────┘
                                  │
                                  ▼
                    ┌──────────────────────────┐
                    │   PostgreSQL Database    │
                    │                          │
                    │  • Users                 │
                    │  • Courses               │
                    │  • Articles              │
                    │  • Enrollments           │
                    │  • etc.                  │
                    └──────────────────────────┘
```

## 🎯 Data Flow Example

### User Login Flow
```
1. User enters email/password
   ↓
2. signIn('credentials', { email, password })
   ↓
3. NextAuth validates with /api/auth/[...nextauth]
   ↓
4. Prisma queries User table with bcrypt.compare
   ↓
5. JWT token created with user id and role
   ↓
6. Session stored in cookie
   ↓
7. Redirect to /student
   ↓
8. UserContext detects session
   ↓
9. Calls userAPI.getProfile() → /api/users/me
   ↓
10. Returns user with activities, badges, etc.
   ↓
11. UI renders with real data
```

## 📚 Documentation

- **SETUP_GUIDE.md** - Complete backend setup
- **BACKEND_README.md** - API documentation
- **FRONTEND_INTEGRATION.md** - Integration details
- **INTEGRATION_SUMMARY.md** - What was integrated

## 🚀 Next Steps

1. ✅ **Test the integration** (you are here)
2. 📝 Implement file uploads (Cloudinary/S3)
3. 👨‍🏫 Migrate teacher portal
4. 👨‍💼 Migrate admin portal
5. 🔔 Add real-time notifications
6. 📧 Implement email service
7. 🚀 Deploy to production

## 💡 Tips

- Use **Prisma Studio** to view/edit database: `npx prisma studio`
- Check **DevTools Network tab** to see API calls
- Enable **React DevTools** to inspect context values
- Use **console.log** in contexts to debug data flow

---

**You're all set!** 🎉

The frontend is now fully integrated with the backend. Login with the test accounts and explore the real data!
