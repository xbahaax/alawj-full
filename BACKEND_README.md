# Backend Implementation Guide

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

Required packages:
- `next-auth@beta` - Authentication
- `@auth/prisma-adapter` - Prisma adapter for NextAuth
- `@prisma/client` - Prisma client
- `prisma` - Prisma CLI
- `bcrypt` - Password hashing
- `zod` - Schema validation
- `@types/bcrypt` - TypeScript types

### 2. Database Setup

#### Configure Database URL

Create `.env.local` file (copy from `.env.example`):

```env
DATABASE_URL="postgresql://user:password@localhost:5432/elawj"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

#### PostgreSQL Installation (if needed)

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**macOS:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Create Database:**
```bash
sudo -u postgres psql
CREATE DATABASE elawj;
CREATE USER elawjuser WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE elawj TO elawjuser;
\q
```

### 3. Run Prisma Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations to create tables
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

### 4. Seed Database

Add to `package.json`:
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  }
}
```

Install ts-node:
```bash
npm install -D ts-node
```

Run seed:
```bash
npx prisma db seed
```

### 5. Start Development Server

```bash
npm run dev
```

## 📋 Test Accounts

After seeding, use these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@elawj.com | password123 |
| Teacher | teacher@elawj.com | password123 |
| Student 1 | student1@elawj.com | password123 |
| Student 2 | student2@elawj.com | password123 |

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signout` - Sign out
- `GET /api/auth/session` - Get current session

### Users

- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update current user profile

### Courses

- `GET /api/courses` - Get all courses
  - Query params: `?published=true&teacherId=xxx`
- `POST /api/courses` - Create course (teacher/admin)
- `GET /api/courses/[id]` - Get single course
- `PUT /api/courses/[id]` - Update course (teacher/admin)
- `DELETE /api/courses/[id]` - Delete course (teacher/admin)
- `POST /api/courses/[id]/enroll` - Enroll in course (student)
- `GET /api/courses/[id]/enroll` - Check enrollment status

### Articles

- `GET /api/articles` - Get all articles
  - Query params: `?category=xxx`
- `POST /api/articles` - Create article (teacher/admin)
- `GET /api/articles/[id]` - Get single article (increments views)
- `PUT /api/articles/[id]` - Update article
- `DELETE /api/articles/[id]` - Delete article

## 🗄️ Database Schema

### Main Models

- **User** - Students, teachers, admins
- **TeacherProfile** - Teacher-specific data
- **Course** - Courses created by teachers
- **Sequence** - Course sections/units
- **Lesson** - Individual lessons (video/pdf/exam)
- **Enrollment** - Student course enrollments
- **LessonProgress** - Lesson completion tracking
- **Article** - Educational articles
- **Post** - Community blog posts
- **Comment** - Post comments
- **Like** - Post likes
- **Badge** - User achievements
- **Activity** - User activity log
- **Payment** - Payment records

## 🔐 Authentication Flow

1. User registers via `/api/auth/register`
2. Password is hashed with bcrypt
3. User logs in via NextAuth credentials provider
4. JWT token is created and stored in session
5. Protected routes check for valid session
6. User role determines access permissions

## 📝 Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Secret for JWT signing
- `NEXTAUTH_URL` - App URL

Optional:
- `AWS_*` - AWS S3 for file uploads
- `CLOUDINARY_*` - Cloudinary for image uploads
- `SMTP_*` - Email notifications

## 🧪 Testing API Endpoints

Use tools like:
- **Postman** - API testing
- **Thunder Client** (VS Code extension)
- **curl** - Command line

Example:
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"STUDENT"}'

# Get courses
curl http://localhost:3000/api/courses
```

## 🔄 Database Migrations

When you change the schema:

```bash
# Create migration
npx prisma migrate dev --name description_of_changes

# Apply to production
npx prisma migrate deploy

# Reset database (development only!)
npx prisma migrate reset
```

## 📊 Prisma Studio

View and edit database data:

```bash
npx prisma studio
```

Opens at `http://localhost:5555`

## 🐛 Troubleshooting

### Connection Errors

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test connection
psql -U elawjuser -d elawj -h localhost
```

### Migration Issues

```bash
# Reset and reseed (DEV ONLY)
npx prisma migrate reset
npx prisma db seed
```

### TypeScript Errors

```bash
# Regenerate Prisma Client
npx prisma generate
```

## 🚢 Deployment

### Vercel + Railway

1. **Database** - Deploy PostgreSQL on Railway
2. **Backend** - Deploy Next.js on Vercel
3. Set environment variables in Vercel dashboard
4. Run migrations: `npx prisma migrate deploy`

### Docker (Alternative)

```bash
docker-compose up -d
```

## 📚 Next Steps

1. ✅ Database schema created
2. ✅ Authentication implemented
3. ✅ API routes created
4. ⏳ File upload implementation (S3/Cloudinary)
5. ⏳ Email notifications
6. ⏳ Payment integration
7. ⏳ Real-time features (Socket.io)
8. ⏳ Testing suite
9. ⏳ CI/CD pipeline
10. ⏳ Production deployment

## 📖 Resources

- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
