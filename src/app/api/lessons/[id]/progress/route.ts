import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/lessons/[id]/progress - Get lesson progress
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const progress = await prisma.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId: session.user.id,
          lessonId: params.id
        }
      },
      include: {
        lesson: {
          include: {
            sequence: {
              include: {
                course: true
              }
            }
          }
        }
      }
    });

    return NextResponse.json({ progress });
  } catch (error) {
    console.error('Error fetching lesson progress:', error);
    return NextResponse.json(
      { error: 'فشل في جلب التقدم' },
      { status: 500 }
    );
  }
}

// POST /api/lessons/[id]/progress - Mark lesson as complete or update progress
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { completed, score, timeSpent } = body;

    // Get lesson details
    const lesson = await prisma.lesson.findUnique({
      where: { id: params.id },
      include: {
        sequence: {
          include: {
            course: {
              include: {
                enrollments: {
                  where: {
                    userId: session.user.id
                  }
                },
                sequences: {
                  include: {
                    lessons: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!lesson) {
      return NextResponse.json(
        { error: 'الدرس غير موجود' },
        { status: 404 }
      );
    }

    // Check if user is enrolled in the course
    if (!lesson.sequence.course.enrollments.length) {
      return NextResponse.json(
        { error: 'يجب التسجيل في الدورة أولاً' },
        { status: 403 }
      );
    }

    // Create or update lesson progress
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId: session.user.id,
          lessonId: params.id
        }
      },
      update: {
        completed: completed !== undefined ? completed : undefined,
        score: score !== undefined ? score : undefined,
        timeSpent: timeSpent !== undefined ? timeSpent : undefined
      },
      create: {
        userId: session.user.id,
        lessonId: params.id,
        completed: completed || false,
        score: score,
        timeSpent: timeSpent
      }
    });

    // If lesson is completed, update user stats and enrollment progress
    if (completed) {
      // Update user's lessons completed count
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          lessonsCompleted: {
            increment: 1
          }
        }
      });

      // Calculate course progress
      const course = lesson.sequence.course;
      const totalLessons = course.sequences.reduce(
        (sum: number, seq: any) => sum + seq.lessons.length,
        0
      );

      // Get all completed lessons for this course
      const completedLessons = await prisma.lessonProgress.count({
        where: {
          userId: session.user.id,
          completed: true,
          lesson: {
            sequence: {
              courseId: course.id
            }
          }
        }
      });

      const courseProgress = totalLessons > 0 
        ? (completedLessons / totalLessons) * 100 
        : 0;

      // Update enrollment progress
      await prisma.enrollment.update({
        where: {
          userId_courseId: {
            userId: session.user.id,
            courseId: course.id
          }
        },
        data: {
          progress: courseProgress,
          status: courseProgress === 100 ? 'COMPLETED' : 'ACTIVE'
        }
      });

      // Create activity
      await prisma.activity.create({
        data: {
          userId: session.user.id,
          title: 'إكمال درس',
          description: `تم إكمال درس: ${lesson.title}`,
          type: 'lesson_complete'
        }
      });

      // Award points (example: 10 points per lesson)
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          points: {
            increment: 10
          }
        }
      });
    }

    return NextResponse.json({ 
      progress,
      message: completed ? 'تم إكمال الدرس' : 'تم تحديث التقدم'
    });
  } catch (error) {
    console.error('Error updating lesson progress:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث التقدم' },
      { status: 500 }
    );
  }
}
