import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10)

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@elawj.com' },
    update: {},
    create: {
      email: 'admin@elawj.com',
      name: 'مدير النظام',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      points: 1000,
      profileImage: null
    }
  })
  console.log('✅ Created admin user:', admin.email)

  // Create teacher
  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@elawj.com' },
    update: {},
    create: {
      email: 'teacher@elawj.com',
      name: 'د. أحمد محمد',
      password: hashedPassword,
      role: 'TEACHER',
      points: 500,
      profileImage: null,
      teacherProfile: {
        create: {
          subjects: ['رياضيات', 'فيزياء'],
          grade: 'الثانوية',
          status: 'APPROVED',
          bio: 'معلم رياضيات وفيزياء مع خبرة 10 سنوات'
        }
      }
    },
    include: {
      teacherProfile: true
    }
  })
  console.log('✅ Created teacher user:', teacher.email)

  // Create students
  const student1 = await prisma.user.upsert({
    where: { email: 'student1@elawj.com' },
    update: {},
    create: {
      email: 'student1@elawj.com',
      name: 'محمد علي',
      password: hashedPassword,
      role: 'STUDENT',
      grade: 'الصف الثاني عشر - علمي',
      points: 250,
      lessonsCompleted: 15,
      successRate: 85.5,
      currentStreak: 7,
      maxStreak: 12,
      profileImage: null
    }
  })
  console.log('✅ Created student 1:', student1.email)

  const student2 = await prisma.user.upsert({
    where: { email: 'student2@elawj.com' },
    update: {},
    create: {
      email: 'student2@elawj.com',
      name: 'فاطمة أحمد',
      password: hashedPassword,
      role: 'STUDENT',
      grade: 'الصف الحادي عشر - أدبي',
      points: 180,
      lessonsCompleted: 10,
      successRate: 78.0,
      currentStreak: 5,
      maxStreak: 8,
      profileImage: null
    }
  })
  console.log('✅ Created student 2:', student2.email)

  // Create courses
  if (teacher.teacherProfile) {
    const course1 = await prisma.course.create({
      data: {
        title: 'الرياضيات المتقدمة',
        description: 'دورة شاملة في الرياضيات المتقدمة للصف الثاني عشر',
        picture: '/course1.jpg',
        keywords: ['رياضيات', 'جبر', 'هندسة', 'تفاضل'],
        published: true,
        teacherId: teacher.teacherProfile.id,
        sequences: {
          create: [
            {
              title: 'الجبر الخطي',
              description: 'مقدمة في الجبر الخطي والمصفوفات',
              order: 1,
              duration: '2 ساعات',
              lessons: {
                create: [
                  {
                    title: 'المصفوفات والعمليات عليها',
                    description: 'تعريف المصفوفات وأنواعها والعمليات الأساسية',
                    type: 'VIDEO',
                    videoUrl: '/videos/matrices.mp4',
                    duration: '25 دقيقة',
                    order: 1
                  },
                  {
                    title: 'محددات المصفوفات',
                    description: 'كيفية حساب محددات المصفوفات المختلفة',
                    type: 'VIDEO',
                    videoUrl: '/videos/determinants.mp4',
                    duration: '30 دقيقة',
                    order: 2
                  }
                ]
              }
            },
            {
              title: 'التفاضل والتكامل',
              description: 'أساسيات التفاضل والتكامل',
              order: 2,
              duration: '3 ساعات',
              lessons: {
                create: [
                  {
                    title: 'مفهوم المشتقة',
                    description: 'التعريف الهندسي والجبري للمشتقة',
                    type: 'VIDEO',
                    videoUrl: '/videos/derivative.mp4',
                    duration: '35 دقيقة',
                    order: 1
                  }
                ]
              }
            }
          ]
        }
      }
    })
    console.log('✅ Created course 1:', course1.title)

    const course2 = await prisma.course.create({
      data: {
        title: 'الفيزياء الحديثة',
        description: 'استكشاف مبادئ الفيزياء الحديثة والميكانيكا الكمية',
        picture: '/course2.jpg',
        keywords: ['فيزياء', 'ميكانيكا', 'كهرومغناطيسية'],
        published: true,
        teacherId: teacher.teacherProfile.id,
        sequences: {
          create: [
            {
              title: 'الميكانيكا الكلاسيكية',
              description: 'قوانين نيوتن والحركة',
              order: 1,
              duration: '2.5 ساعة',
              lessons: {
                create: [
                  {
                    title: 'قوانين نيوتن للحركة',
                    description: 'القوانين الثلاثة لنيوتن وتطبيقاتها',
                    type: 'VIDEO',
                    videoUrl: '/videos/newton.mp4',
                    duration: '40 دقيقة',
                    order: 1
                  }
                ]
              }
            }
          ]
        }
      }
    })
    console.log('✅ Created course 2:', course2.title)

    // Enroll student1 in course1
    await prisma.enrollment.create({
      data: {
        userId: student1.id,
        courseId: course1.id,
        status: 'ACTIVE',
        progress: 35.5
      }
    })
    console.log('✅ Enrolled student1 in course1')
  }

  // Create articles
  const article1 = await prisma.article.create({
    data: {
      title: 'استراتيجيات حل المسائل الرياضية',
      description: 'تعلم الطرق المتقدمة لحل المسائل الرياضية بطريقة منهجية وفعالة',
      content: `# استراتيجيات حل المسائل الرياضية

في هذا المقال، سنتعلم الطرق المتقدمة لحل المسائل الرياضية بطريقة منهجية وفعالة.

## الخطوات الأساسية

1. **فهم المسألة**: قراءة المسألة بعناية وتحديد المطلوب
2. **التخطيط**: اختيار الاستراتيجية المناسبة للحل
3. **التنفيذ**: تطبيق الخطة المحددة
4. **المراجعة**: التأكد من صحة النتيجة`,
      category: 'رياضيات',
      picture: '/ma9ala3.jpg',
      keywords: ['رياضيات', 'حل المسائل', 'استراتيجيات'],
      authorId: teacher.id,
      readTime: '5 دقائق قراءة',
      views: 1200,
      published: true
    }
  })
  console.log('✅ Created article 1:', article1.title)

  // Create badges for student1
  await prisma.badge.create({
    data: {
      userId: student1.id,
      title: 'المتفوق',
      event: 'إكمال 10 دروس',
      color: 'text-yellow-500',
      icon: 'Award'
    }
  })
  console.log('✅ Created badges for student1')

  // Create activities
  await prisma.activity.create({
    data: {
      userId: student1.id,
      title: 'إكمال درس جديد',
      description: 'أكملت درس المصفوفات والعمليات عليها',
      type: 'LESSON_COMPLETED'
    }
  })
  console.log('✅ Created activities for student1')

  console.log('\n🎉 Database seeded successfully!\n')
  console.log('📧 Login credentials:')
  console.log('Admin: admin@elawj.com / password123')
  console.log('Teacher: teacher@elawj.com / password123')
  console.log('Student 1: student1@elawj.com / password123')
  console.log('Student 2: student2@elawj.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
