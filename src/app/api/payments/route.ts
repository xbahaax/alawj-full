import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/payments - Get user's payments
export async function GET(req: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId') || session.user.id;

    // Only allow users to view their own payments unless admin
    if (userId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const payments = await prisma.payment.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ payments });
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json(
      { error: 'فشل في جلب المدفوعات' },
      { status: 500 }
    );
  }
}

// POST /api/payments - Create a new payment
export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { amount, currency, method, description } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'المبلغ غير صالح' },
        { status: 400 }
      );
    }

    if (!method) {
      return NextResponse.json(
        { error: 'طريقة الدفع مطلوبة' },
        { status: 400 }
      );
    }

    const payment = await prisma.payment.create({
      data: {
        userId: session.user.id,
        amount,
        currency: currency || 'USD',
        method,
        description,
        status: 'PENDING'
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json({ 
      payment,
      message: 'تم إنشاء طلب الدفع'
    });
  } catch (error) {
    console.error('Error creating payment:', error);
    return NextResponse.json(
      { error: 'فشل في إنشاء طلب الدفع' },
      { status: 500 }
    );
  }
}
