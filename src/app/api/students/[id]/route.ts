import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/students/[id] - Get specific student details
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

    // Allow users to view their own profile or admin/teacher to view any
    if (
      params.id !== session.user.id &&
      session.user.role !== 'ADMIN' &&
      session.user.role !== 'TEACHER'
    ) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const student = await prisma.user.findUnique({
      where: { id: params.id },
      include: {
        enrollments: {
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
                },
                sequences: {
                  include: {
                    lessons: {
                      include: {
                        progress: {
                          where: {
                            userId: params.id
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        badges: {
          orderBy: {
            createdAt: 'desc'
          }
        },
        activities: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 20
        },
        subjects: true,
        _count: {
          select: {
            enrollments: true,
            activities: true,
            badges: true
          }
        }
      }
    });

    if (!student) {
      return NextResponse.json(
        { error: 'الطالب غير موجود' },
        { status: 404 }
      );
    }

    // Don't send password
    const { password, ...studentData } = student;

    return NextResponse.json({ student: studentData });
  } catch (error) {
    console.error('Error fetching student:', error);
    return NextResponse.json(
      { error: 'فشل في جلب بيانات الطالب' },
      { status: 500 }
    );
  }
}

// PUT /api/students/[id] - Update student profile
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

    // Allow users to update their own profile or admin to update any
    if (params.id !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { name, phone, grade, profileImage } = body;

    const updateData: any = {};
    
    if (name) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (grade !== undefined) updateData.grade = grade;
    if (profileImage !== undefined) updateData.profileImage = profileImage;

    const updatedStudent = await prisma.user.update({
      where: { id: params.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        grade: true,
        profileImage: true,
        points: true,
        lessonsCompleted: true,
        successRate: true,
        currentStreak: true
      }
    });

    return NextResponse.json({ 
      student: updatedStudent,
      message: 'تم تحديث الملف الشخصي'
    });
  } catch (error) {
    console.error('Error updating student:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث الملف الشخصي' },
      { status: 500 }
    );
  }
}
