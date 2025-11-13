import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/sequences/[id] - Get specific sequence
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sequence = await prisma.sequence.findUnique({
      where: { id: params.id },
      include: {
        course: {
          include: {
            teacher: {
              include: {
                user: {
                  select: {
                    name: true,
                    profileImage: true
                  }
                }
              }
            }
          }
        },
        lessons: {
          orderBy: {
            order: 'asc'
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

    return NextResponse.json({ sequence });
  } catch (error) {
    console.error('Error fetching sequence:', error);
    return NextResponse.json(
      { error: 'فشل في جلب التسلسل' },
      { status: 500 }
    );
  }
}

// PUT /api/sequences/[id] - Update sequence
export async function PUT(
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
    const { title, description, duration, order } = body;

    const updateData: any = {};
    
    if (title) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (duration !== undefined) updateData.duration = duration;
    if (order !== undefined) updateData.order = order;

    const updatedSequence = await prisma.sequence.update({
      where: { id: params.id },
      data: updateData,
      include: {
        lessons: true
      }
    });

    return NextResponse.json({ 
      sequence: updatedSequence,
      message: 'تم تحديث التسلسل'
    });
  } catch (error) {
    console.error('Error updating sequence:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث التسلسل' },
      { status: 500 }
    );
  }
}

// DELETE /api/sequences/[id] - Delete sequence
export async function DELETE(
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

    await prisma.sequence.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ 
      message: 'تم حذف التسلسل'
    });
  } catch (error) {
    console.error('Error deleting sequence:', error);
    return NextResponse.json(
      { error: 'فشل في حذف التسلسل' },
      { status: 500 }
    );
  }
}
