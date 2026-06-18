import { NextRequest, NextResponse } from 'next/server';
const BACKEND = process.env.BACKEND_URL || 'http://node_app:9876';

// GET /api/employee/products/trash?storeId=X
export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    const storeId = request.nextUrl.searchParams.get('storeId');
    const qs = storeId ? `?storeId=${storeId}` : '';
    const res = await fetch(`${BACKEND}/api/employee/products/trash${qs}`, {
      headers: { Authorization: auth },
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
