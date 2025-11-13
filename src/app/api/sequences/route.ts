import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// POST /api/sequences - Create a new sequence
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session || (session.user.role !== 'TEACHER' && session.user.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { courseId, title, description, duration, order } = body;

    if (!courseId || !title) {
      return NextResponse.json(
        { error: 'معرف الدورة والعنوان مطلوبان' },
        { status: 400 }
      );
    }

    // Verify course exists and user is the teacher
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        teacher: true
      }
    });

    if (!course) {
      return NextResponse.json(
        { error: 'الدورة غير موجودة' },
        { status: 404 }
      );
    }

    // Check if user is the teacher of this course or admin
    if (course.teacher.userId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    // Get next order if not provided
    let sequenceOrder = order;
    if (!sequenceOrder) {
      const maxOrder = await prisma.sequence.aggregate({
        where: { courseId },
        _max: { order: true }
      });
      sequenceOrder = (maxOrder._max.order || 0) + 1;
    }

    const sequence = await prisma.sequence.create({
      data: {
        courseId,
        title,
        description,
        duration,
        order: sequenceOrder
      },
      include: {
        lessons: true
      }
    });

    return NextResponse.json({ 
      sequence,
      message: 'تم إنشاء التسلسل بنجاح'
    });
  } catch (error) {
    console.error('Error creating sequence:', error);
    return NextResponse.json(
      { error: 'فشل في إنشاء التسلسل' },
      { status: 500 }
    );
  }
}
