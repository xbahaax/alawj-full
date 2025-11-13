import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/teachers/[id] - Get specific teacher
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const teacher = await prisma.teacherProfile.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            profileImage: true,
            createdAt: true
          }
        },
        courses: {
          include: {
            _count: {
              select: {
                enrollments: true
              }
            }
          }
        },
        students: {
          include: {
            teacher: {
              include: {
                user: {
                  select: {
                    name: true,
                    email: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!teacher) {
      return NextResponse.json(
        { error: 'المعلم غير موجود' },
        { status: 404 }
      );
    }

    return NextResponse.json({ teacher });
  } catch (error) {
    console.error('Error fetching teacher:', error);
    return NextResponse.json(
      { error: 'فشل في جلب بيانات المعلم' },
      { status: 500 }
    );
  }
}

// PUT /api/teachers/[id] - Update teacher profile
export async function PUT(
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

    const teacher = await prisma.teacherProfile.findUnique({
      where: { id: params.id }
    });

    if (!teacher) {
      return NextResponse.json(
        { error: 'المعلم غير موجود' },
        { status: 404 }
      );
    }

    // Only the teacher themselves or admin can update
    if (teacher.userId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { subjects, grade, bio, status } = body;

    const updateData: any = {};
    
    if (subjects) updateData.subjects = subjects;
    if (grade) updateData.grade = grade;
    if (bio !== undefined) updateData.bio = bio;
    
    // Only admin can change status
    if (status && session.user.role === 'ADMIN') {
      updateData.status = status;
    }

    const updatedTeacher = await prisma.teacherProfile.update({
      where: { id: params.id },
      data: updateData,
      include: {
        user: true
      }
    });

    return NextResponse.json({ 
      teacher: updatedTeacher,
      message: 'تم تحديث الملف الشخصي'
    });
  } catch (error) {
    console.error('Error updating teacher:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث الملف الشخصي' },
      { status: 500 }
    );
  }
}

// DELETE /api/teachers/[id] - Delete teacher (admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    await prisma.teacherProfile.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ 
      message: 'تم حذف المعلم'
    });
  } catch (error) {
    console.error('Error deleting teacher:', error);
    return NextResponse.json(
      { error: 'فشل في حذف المعلم' },
      { status: 500 }
    );
  }
}
