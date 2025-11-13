import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/courses - Get all courses
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get('published')
    const teacherId = searchParams.get('teacherId')

    const where: any = {}
    
    if (published) {
      where.published = published === 'true'
    }
    
    if (teacherId) {
      where.teacherId = teacherId
    }

    const courses = await prisma.course.findMany({
      where,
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
            lessons: true
          }
        },
        _count: {
          select: {
            enrollments: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ courses })
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { error: 'فشل في جلب الدورات' },
      { status: 500 }
    )
  }
}

// POST /api/courses - Create a new course (teachers and admins only)
export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session || (session.user.role !== 'TEACHER' && session.user.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      )
    }

    const body = await req.json()
    const { title, description, picture, keywords, published } = body

    // Get teacher profile
    const teacherProfile = await prisma.teacherProfile.findUnique({
      where: {
        userId: session.user.id
      }
    })

    if (!teacherProfile) {
      return NextResponse.json(
        { error: 'الملف الشخصي للمعلم غير موجود' },
        { status: 404 }
      )
    }

    const course = await prisma.course.create({
      data: {
        title,
        description,
        picture,
        keywords: keywords || [],
        published: published || false,
        teacherId: teacherProfile.id
      },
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
    })

    return NextResponse.json({ course }, { status: 201 })
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json(
      { error: 'فشل في إنشاء الدورة' },
      { status: 500 }
    )
  }
}
