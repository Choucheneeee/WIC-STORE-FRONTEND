import { NextRequest, NextResponse } from 'next/server';
const BACKEND = process.env.BACKEND_URL || 'http://node_app:9876';

// PATCH /api/employee/products/[id]/restore?storeId=X
export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    const { id } = await context.params;
    const storeId = request.nextUrl.searchParams.get('storeId');
    const qs = storeId ? `?storeId=${storeId}` : '';
    const res = await fetch(`${BACKEND}/api/employee/products/${id}/restore${qs}`, {
      method: 'PATCH',
      headers: { Authorization: auth },
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
