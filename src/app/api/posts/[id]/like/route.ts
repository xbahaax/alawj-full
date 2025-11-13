import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// POST /api/posts/[id]/like - Toggle like on post
export async function POST(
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

    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        postId_userId: {
          postId: params.id,
          userId: session.user.id
        }
      }
    });

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: {
          postId_userId: {
            postId: params.id,
            userId: session.user.id
          }
        }
      });

      return NextResponse.json({ 
        liked: false,
        message: 'تم إلغاء الإعجاب'
      });
    } else {
      // Like
      await prisma.like.create({
        data: {
          postId: params.id,
          userId: session.user.id
        }
      });

      return NextResponse.json({ 
        liked: true,
        message: 'تم الإعجاب'
      });
    }
  } catch (error) {
    console.error('Error toggling like:', error);
    return NextResponse.json(
      { error: 'فشل في تحديث الإعجاب' },
      { status: 500 }
    );
  }
}
