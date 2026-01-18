import { NextRequest, NextResponse } from 'next/server';
import { userQueries, contactQueries, dealQueries } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const user = userQueries.findById(decoded.sub);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      id: user?.id || decoded.sub,
      email: user?.email || 'user@example.com',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      role: user?.role || 'USER',
      isActive: user?.isActive !== false,
      createdAt: user?.createdAt || new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { firstName, lastName } = body;

    userQueries.update(decoded.sub, {
      firstName: firstName || undefined,
      lastName: lastName || undefined,
    });

    const user = userQueries.findById(decoded.sub);

    return NextResponse.json({
      id: user?.id || decoded.sub,
      email: user?.email || 'user@example.com',
      firstName: user?.firstName || firstName || '',
      lastName: user?.lastName || lastName || '',
      role: user?.role || 'USER',
    });
  } catch (error: any) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
