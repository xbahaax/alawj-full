import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/courses/[id] - Get single course
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const course = await prisma.course.findUnique({
      where: {
        id: params.id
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
        },
        sequences: {
          include: {
            lessons: {
              orderBy: {
                order: 'asc'
              }
            }
          },
          orderBy: {
            order: 'asc'
          }
        },
        enrollments: {
          select: {
            userId: true,
            progress: true,
            status: true
          }
        }
      }
    })

    if (!course) {
      return NextResponse.json(
        { error: 'الدورة غير موجودة' },
        { status: 404 }
      )
    }

    return NextResponse.json({ course })
  } catch (error) {
    console.error('Error fetching course:', error)
    return NextResponse.json(
      { error: 'فشل في جلب الدورة' },
      { status: 500 }
    )
  }
}

// PUT /api/courses/:id - Update a course
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const course = await prisma.course.update({
      where: {
        id: params.id
      },
      data: {
        title,
        description,
        picture,
        keywords,
        published
      },
      include: {
        teacher: {
          include: {
            user: true
          }
        }
      }
    })

    return NextResponse.json({ course })
  } catch (error) {
    console.error('Error updating course:', error)
    return NextResponse.json(
      { error: 'فشل في تحديث الدورة' },
      { status: 500 }
    )
  }
}

// DELETE /api/courses/:id - Delete a course
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()

    if (!session || (session.user.role !== 'TEACHER' && session.user.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      )
    }

    await prisma.course.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'تم حذف الدورة بنجاح' })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json(
      { error: 'فشل في حذف الدورة' },
      { status: 500 }
    )
  }
}
