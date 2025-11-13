import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/users/me - Get current user profile
export async function GET() {
  try {
    const session = await auth()

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        grade: true,
        profileImage: true,
        points: true,
        lessonsCompleted: true,
        successRate: true,
        currentStreak: true,
        maxStreak: true,
        avgTime: true,
        subjects: {
          select: {
            subject: true
          }
        },
        badges: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        },
        activities: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        },
        enrollments: {
          include: {
            course: {
              select: {
                id: true,
                title: true,
                picture: true
              }
            }
          }
        },
        teacherProfile: {
          include: {
            courses: {
              select: {
                id: true,
                title: true,
                picture: true
              }
            }
          }
        },
        createdAt: true,
        updatedAt: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'المستخدم غير موجود' },
        { status: 404 }
      )
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Error fetching user profile:', error)
    return NextResponse.json(
      { error: 'فشل في جلب الملف الشخصي' },
      { status: 500 }
    )
  }
}

// PUT /api/users/me - Update current user profile
export async function PUT(req: NextRequest) {
  try {
    const session = await auth()

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { name, phone, grade, profileImage } = body

    const user = await prisma.user.update({
      where: {
        id: session.user.id
      },
      data: {
        name,
        phone,
        grade,
        profileImage
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        grade: true,
        profileImage: true,
        points: true
      }
    })

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Error updating user profile:', error)
    return NextResponse.json(
      { error: 'فشل في تحديث الملف الشخصي' },
      { status: 500 }
    )
  }
}
