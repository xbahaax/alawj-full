import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/courses/:id/enroll - Enroll in a course
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()

    if (!session) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      )
    }

    if (session.user.role !== 'STUDENT') {
      return NextResponse.json(
        { error: 'يمكن للطلاب فقط التسجيل في الدورات' },
        { status: 403 }
      )
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId: params.id
        }
      }
    })

    if (existingEnrollment) {
      return NextResponse.json(
        { error: 'أنت مسجل بالفعل في هذه الدورة' },
        { status: 400 }
      )
    }

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId: session.user.id,
        courseId: params.id,
        status: 'ACTIVE',
        progress: 0
      },
      include: {
        course: true
      }
    })

    // Create activity log
    await prisma.activity.create({
      data: {
        userId: session.user.id,
        title: `تسجيل في دورة ${enrollment.course.title}`,
        description: `تم التسجيل في دورة ${enrollment.course.title} بنجاح`
      }
    })

    return NextResponse.json({ enrollment }, { status: 201 })
  } catch (error) {
    console.error('Error enrolling in course:', error)
    return NextResponse.json(
      { error: 'فشل التسجيل في الدورة' },
      { status: 500 }
    )
  }
}

// GET /api/courses/:id/enroll - Check enrollment status
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()

    if (!session) {
      return NextResponse.json({ enrolled: false, enrollment: null })
    }

    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId: params.id
        }
      }
    })

    return NextResponse.json({
      enrolled: !!enrollment,
      enrollment
    })
  } catch (error) {
    console.error('Error checking enrollment:', error)
    return NextResponse.json(
      { error: 'فشل في فحص حالة التسجيل' },
      { status: 500 }
    )
  }
}
