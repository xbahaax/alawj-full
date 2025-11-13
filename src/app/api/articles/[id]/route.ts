import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/articles/[id] - Get single article and increment views
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Increment views
    const article = await prisma.article.update({
      where: {
        id: params.id
      },
      data: {
        views: {
          increment: 1
        }
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            profileImage: true
          }
        }
      }
    })

    if (!article) {
      return NextResponse.json(
        { error: 'المقال غير موجود' },
        { status: 404 }
      )
    }

    return NextResponse.json({ article })
  } catch (error) {
    console.error('Error fetching article:', error)
    return NextResponse.json(
      { error: 'فشل في جلب المقال' },
      { status: 500 }
    )
  }
}

// PUT /api/articles/[id] - Update article
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { title, description, content, category, picture, keywords, published } = body

    const article = await prisma.article.update({
      where: {
        id: params.id
      },
      data: {
        title,
        description,
        content,
        category,
        picture,
        keywords,
        published,
        readTime: `${Math.ceil(content.split(' ').length / 200)} دقائق قراءة`
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            profileImage: true
          }
        }
      }
    })

    return NextResponse.json({ article })
  } catch (error) {
    console.error('Error updating article:', error)
    return NextResponse.json(
      { error: 'فشل في تحديث المقال' },
      { status: 500 }
    )
  }
}

// DELETE /api/articles/[id] - Delete article
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.article.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'تم حذف المقال بنجاح' })
  } catch (error) {
    console.error('Error deleting article:', error)
    return NextResponse.json(
      { error: 'فشل في حذف المقال' },
      { status: 500 }
    )
  }
}
