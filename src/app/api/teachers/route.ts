import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/teachers - Get all teachers or teacher requests
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const where: any = {};
    
    if (status) {
      where.status = status;
    }

    const teachers = await prisma.teacherProfile.findMany({
      where,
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
          select: {
            id: true,
            title: true,
            published: true
          }
        },
        _count: {
          select: {
            courses: true,
            students: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ teachers });
  } catch (error) {
    console.error('Error fetching teachers:', error);
    return NextResponse.json(
      { error: 'فشل في جلب المعلمين' },
      { status: 500 }
    );
  }
}

// POST /api/teachers - Create teacher profile or approve/reject request
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { action, teacherId, subjects, grade, bio } = body;

    // Admin approving/rejecting teacher
    if (action === 'approve' || action === 'reject') {
      if (session.user.role !== 'ADMIN') {
        return NextResponse.json(
          { error: 'غير مصرح' },
          { status: 403 }
        );
      }

      const updatedTeacher = await prisma.teacherProfile.update({
        where: { id: teacherId },
        data: {
          status: action === 'approve' ? 'APPROVED' : 'REJECTED'
        },
        include: {
          user: true
        }
      });

      return NextResponse.json({ 
        teacher: updatedTeacher,
        message: action === 'approve' ? 'تم قبول المعلم' : 'تم رفض المعلم'
      });
    }

    // Create new teacher profile (request)
    const existingProfile = await prisma.teacherProfile.findUnique({
      where: { userId: session.user.id }
    });

    if (existingProfile) {
      return NextResponse.json(
        { error: 'الملف الشخصي للمعلم موجود بالفعل' },
        { status: 400 }
      );
    }

    const teacherProfile = await prisma.teacherProfile.create({
      data: {
        userId: session.user.id,
        subjects: subjects || [],
        grade: grade || '',
        bio: bio || '',
        status: 'PENDING'
      },
      include: {
        user: true
      }
    });

    return NextResponse.json({ 
      teacher: teacherProfile,
      message: 'تم إرسال طلب التسجيل كمعلم'
    });
  } catch (error) {
    console.error('Error creating/updating teacher:', error);
    return NextResponse.json(
      { error: 'فشل في معالجة الطلب' },
      { status: 500 }
    );
  }
}
