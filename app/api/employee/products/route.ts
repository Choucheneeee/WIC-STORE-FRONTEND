import { NextRequest, NextResponse } from 'next/server';
const BACKEND = process.env.BACKEND_URL || 'http://node_app:9876';

// GET /api/employee/products?storeId=X
export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    // Forward storeId query param to backend
    const storeId = request.nextUrl.searchParams.get('storeId');
    const qs = storeId ? `?storeId=${storeId}` : '';
    const res = await fetch(`${BACKEND}/api/employee/products${qs}`, {
      headers: { Authorization: auth },
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}

// POST /api/employee/products?storeId=X — multipart/form-data (image upload)
export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    // Forward storeId query param to backend
    const storeId = request.nextUrl.searchParams.get('storeId');
    const qs = storeId ? `?storeId=${storeId}` : '';
    const formData = await request.formData();
    const res = await fetch(`${BACKEND}/api/employee/products${qs}`, {
      method: 'POST',
      headers: { Authorization: auth },
      body: formData,
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
