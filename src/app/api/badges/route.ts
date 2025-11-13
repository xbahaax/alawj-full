import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/lib/auth'

// GET /api/badges - list badges
export async function GET() {
  try {
    const badges = await prisma.badge.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json({ badges })
  } catch (err) {
    console.error('GET /api/badges error', err)
    return NextResponse.json({ error: 'Failed to fetch badges' }, { status: 500 })
  }
}

// POST /api/badges - create badge
export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { title, color, icon, event } = await req.json()
    const badge = await prisma.badge.create({ data: { title, color, icon, event, createdById: session.user.id } })

    return NextResponse.json({ badge })
  } catch (err) {
    console.error('POST /api/badges error', err)
    return NextResponse.json({ error: 'Failed to create badge' }, { status: 500 })
  }
}

// PUT /api/badges - update badge
export async function PUT(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id, title, color, icon, event } = await req.json()
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    const badge = await prisma.badge.update({ where: { id: Number(id) }, data: { title, color, icon, event } })
    return NextResponse.json({ badge })
  } catch (err) {
    console.error('PUT /api/badges error', err)
    return NextResponse.json({ error: 'Failed to update badge' }, { status: 500 })
  }
}

// DELETE /api/badges - delete badge (id query)
export async function DELETE(req: Request) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const url = new URL(req.url)
    const id = url.searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    await prisma.badge.delete({ where: { id: Number(id) } })
    return NextResponse.json({ message: 'Deleted' })
  } catch (err) {
    console.error('DELETE /api/badges error', err)
    return NextResponse.json({ error: 'Failed to delete badge' }, { status: 500 })
  }
}
