import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// POST /api/sequences/[id]/lessons - Create a new lesson in a sequence
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session || (session.user.role !== 'TEACHER' && session.user.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const sequence = await prisma.sequence.findUnique({
      where: { id: params.id },
      include: {
        course: {
          include: {
            teacher: true
          }
        }
      }
    });

    if (!sequence) {
      return NextResponse.json(
        { error: 'التسلسل غير موجود' },
        { status: 404 }
      );
    }

    // Check if user is the teacher of this course or admin
    if (sequence.course.teacher.userId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, description, type, content, videoUrl, pdfUrl, duration, order } = body;

    if (!title || !type) {
      return NextResponse.json(
        { error: 'العنوان والنوع مطلوبان' },
        { status: 400 }
      );
    }

    // Get next order if not provided
    let lessonOrder = order;
    if (!lessonOrder) {
      const maxOrder = await prisma.lesson.aggregate({
        where: { sequenceId: params.id },
        _max: { order: true }
      });
      lessonOrder = (maxOrder._max.order || 0) + 1;
    }

    const lesson = await prisma.lesson.create({
      data: {
        sequenceId: params.id,
        title,
        description,
        type,
        content,
        videoUrl,
        pdfUrl,
        duration,
        order: lessonOrder
      }
    });

    // Update course lessons count
    await prisma.course.update({
      where: { id: sequence.courseId },
      data: {
        lessonsCount: {
          increment: 1
        }
      }
    });

    return NextResponse.json({ 
      lesson,
      message: 'تم إنشاء الدرس بنجاح'
    });
  } catch (error) {
    console.error('Error creating lesson:', error);
    return NextResponse.json(
      { error: 'فشل في إنشاء الدرس' },
      { status: 500 }
    );
  }
}
