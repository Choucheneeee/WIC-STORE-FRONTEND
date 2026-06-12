import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

// PUT /api/stores/:storeId/members/:memberId — update a member
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ storeId: string; memberId: string }> }
) {
  try {
    const { storeId, memberId } = await context.params;

    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    const response = await fetch(
      `${BACKEND_URL}/api/stores/${storeId}/members/${memberId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: authHeader,
        },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}

// DELETE /api/stores/:storeId/members/:memberId — remove a member
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ storeId: string; memberId: string }> }
) {
  try {
    const { storeId, memberId } = await context.params;

    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const response = await fetch(
      `${BACKEND_URL}/api/stores/${storeId}/members/${memberId}`,
      {
        method: 'DELETE',
        headers: { Authorization: authHeader },
      }
    );

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
