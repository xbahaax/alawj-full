import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'

// GET /api/lessons - list lessons (query by sequenceId or courseId)
export async function GET(req: Request) {
  const url = new URL(req.url)
  const sequenceId = url.searchParams.get('sequenceId')
  const courseId = url.searchParams.get('courseId')

  try {
    const where: any = {}
    if (sequenceId) where.sequenceId = Number(sequenceId)
    if (courseId) where.courseId = Number(courseId)

    const lessons = await prisma.lesson.findMany({ where, orderBy: { createdAt: 'asc' } })
    return NextResponse.json({ lessons })
  } catch (err) {
    console.error('GET /api/lessons error', err)
    return NextResponse.json({ error: 'Failed to fetch lessons' }, { status: 500 })
  }
}

// POST /api/lessons - create a lesson
export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { title, description, sequenceId, courseId, type = 'VIDEO', duration, contentUrl } = body

    const lesson = await prisma.lesson.create({
      data: {
        title,
        description,
        sequenceId: sequenceId ? Number(sequenceId) : undefined,
        courseId: courseId ? Number(courseId) : undefined,
        type,
        duration,
        contentUrl,
        authorId: session.user.id,
      },
    })

    return NextResponse.json({ lesson })
  } catch (err) {
    console.error('POST /api/lessons error', err)
    return NextResponse.json({ error: 'Failed to create lesson' }, { status: 500 })
  }
}

// PUT /api/lessons - update lesson by id (id in body)
export async function PUT(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { id, title, description, duration, contentUrl, type } = body
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    const lesson = await prisma.lesson.update({
      where: { id: Number(id) },
      data: { title, description, duration, contentUrl, type },
    })

    return NextResponse.json({ lesson })
  } catch (err) {
    console.error('PUT /api/lessons error', err)
    return NextResponse.json({ error: 'Failed to update lesson' }, { status: 500 })
  }
}

// DELETE /api/lessons - delete lesson by id (id query param)
export async function DELETE(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const url = new URL(req.url)
    const id = url.searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    await prisma.lesson.delete({ where: { id: Number(id) } })

    return NextResponse.json({ message: 'Deleted' })
  } catch (err) {
    console.error('DELETE /api/lessons error', err)
    return NextResponse.json({ error: 'Failed to delete lesson' }, { status: 500 })
  }
}
