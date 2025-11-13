import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/articles - Get all published articles
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    const where: any = { published: true }
    
    if (category) {
      where.category = category
    }

    const articles = await prisma.article.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            profileImage: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ articles })
  } catch (error) {
    console.error('Error fetching articles:', error)
    return NextResponse.json(
      { error: 'فشل في جلب المقالات' },
      { status: 500 }
    )
  }
}

// POST /api/articles - Create a new article (teacher/admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, content, category, picture, keywords, authorId, published } = body

    const article = await prisma.article.create({
      data: {
        title,
        description,
        content,
        category,
        picture,
        keywords: keywords || [],
        authorId,
        readTime: `${Math.ceil(content.split(' ').length / 200)} دقائق قراءة`,
        published: published || true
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

    return NextResponse.json({ article }, { status: 201 })
  } catch (error) {
    console.error('Error creating article:', error)
    return NextResponse.json(
      { error: 'فشل في إنشاء المقال' },
      { status: 500 }
    )
  }
}
