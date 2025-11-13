import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/admin/stats - Get dashboard statistics
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    // Get user statistics
    const totalUsers = await prisma.user.count();
    const totalStudents = await prisma.user.count({
      where: { role: 'STUDENT' }
    });
    const totalTeachers = await prisma.teacherProfile.count({
      where: { status: 'APPROVED' }
    });
    const pendingTeachers = await prisma.teacherProfile.count({
      where: { status: 'PENDING' }
    });

    // Get course statistics
    const totalCourses = await prisma.course.count();
    const publishedCourses = await prisma.course.count({
      where: { published: true }
    });
    const totalEnrollments = await prisma.enrollment.count();
    const activeEnrollments = await prisma.enrollment.count({
      where: { status: 'ACTIVE' }
    });

    // Get content statistics
    const totalArticles = await prisma.article.count();
    const publishedArticles = await prisma.article.count({
      where: { published: true }
    });
    const totalLessons = await prisma.lesson.count();
    const totalSequences = await prisma.sequence.count();

    // Get payment statistics
    const paymentStats = await prisma.payment.aggregate({
      _sum: {
        amount: true
      },
      _count: {
        id: true
      },
      where: {
        status: 'COMPLETED'
      }
    });

    const pendingPayments = await prisma.payment.count({
      where: { status: 'PENDING' }
    });

    // Get activity statistics
    const recentActivities = await prisma.activity.findMany({
      take: 10,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            role: true
          }
        }
      }
    });

    // Calculate growth (example: users in last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const newUsersLastMonth = await prisma.user.count({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      }
    });

    const newCoursesLastMonth = await prisma.course.count({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      }
    });

    // Get top courses by enrollments
    const topCourses = await prisma.course.findMany({
      take: 5,
      orderBy: {
        enrollments: {
          _count: 'desc'
        }
      },
      include: {
        teacher: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          }
        },
        _count: {
          select: {
            enrollments: true
          }
        }
      }
    });

    const stats = {
      users: {
        total: totalUsers,
        students: totalStudents,
        teachers: totalTeachers,
        pendingTeachers: pendingTeachers,
        newLastMonth: newUsersLastMonth
      },
      courses: {
        total: totalCourses,
        published: publishedCourses,
        unpublished: totalCourses - publishedCourses,
        newLastMonth: newCoursesLastMonth,
        topCourses: topCourses
      },
      enrollments: {
        total: totalEnrollments,
        active: activeEnrollments,
        completed: await prisma.enrollment.count({
          where: { status: 'COMPLETED' }
        }),
        dropped: await prisma.enrollment.count({
          where: { status: 'DROPPED' }
        })
      },
      content: {
        articles: totalArticles,
        publishedArticles: publishedArticles,
        lessons: totalLessons,
        sequences: totalSequences
      },
      payments: {
        totalRevenue: paymentStats._sum.amount || 0,
        totalTransactions: paymentStats._count.id,
        pendingPayments: pendingPayments,
        completedPayments: paymentStats._count.id
      },
      activities: recentActivities
    };

    return NextResponse.json({ stats });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { error: 'فشل في جلب الإحصائيات' },
      { status: 500 }
    );
  }
}
