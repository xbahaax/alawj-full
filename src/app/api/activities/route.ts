import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'

// GET /api/activities - list recent activities (optionally by userId)
export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const userId = url.searchParams.get('userId')
    const where: any = {}
    if (userId) where.userId = Number(userId)

    const activities = await prisma.activity.findMany({ where, orderBy: { createdAt: 'desc' }, include: { user: true }, take: 50 })
    return NextResponse.json({ activities })
  } catch (err) {
    console.error('GET /api/activities error', err)
    return NextResponse.json({ error: 'Failed to fetch activities' }, { status: 500 })
  }
}

// POST /api/activities - create activity
export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { title, meta } = await req.json()
    const activity = await prisma.activity.create({ data: { title, meta: meta || {}, userId: session.user.id } })
    return NextResponse.json({ activity })
  } catch (err) {
    console.error('POST /api/activities error', err)
    return NextResponse.json({ error: 'Failed to create activity' }, { status: 500 })
  }
}

// DELETE /api/activities - delete activity (id query)
export async function DELETE(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const url = new URL(req.url)
    const id = url.searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    await prisma.activity.delete({ where: { id: Number(id) } })
    return NextResponse.json({ message: 'Deleted' })
  } catch (err) {
    console.error('DELETE /api/activities error', err)
    return NextResponse.json({ error: 'Failed to delete activity' }, { status: 500 })
  }
}
