import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/students - Get all students (admin/teacher only)
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'TEACHER')) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get('courseId');
    const limit = parseInt(searchParams.get('limit') || '100');

    let students;

    if (courseId) {
      // Get students enrolled in a specific course
      const enrollments = await prisma.enrollment.findMany({
        where: {
          courseId: courseId,
          status: 'ACTIVE'
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              profileImage: true,
              points: true,
              lessonsCompleted: true,
              successRate: true,
              currentStreak: true,
              createdAt: true
            }
          }
        },
        take: limit
      });

      students = enrollments.map((enrollment: any) => ({
        ...enrollment.user,
        enrollmentProgress: enrollment.progress,
        enrollmentStatus: enrollment.status,
        enrolledAt: enrollment.createdAt
      }));
    } else {
      // Get all students
      students = await prisma.user.findMany({
        where: {
          role: 'STUDENT'
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          profileImage: true,
          points: true,
          lessonsCompleted: true,
          successRate: true,
          currentStreak: true,
          grade: true,
          createdAt: true,
          enrollments: {
            include: {
              course: {
                select: {
                  title: true
                }
              }
            }
          },
          _count: {
            select: {
              enrollments: true,
              activities: true
            }
          }
        },
        take: limit,
        orderBy: {
          createdAt: 'desc'
        }
      });
    }

    return NextResponse.json({ students });
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'فشل في جلب الطلاب' },
      { status: 500 }
    );
  }
}
