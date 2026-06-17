import { NextRequest, NextResponse } from 'next/server';
const BACKEND = process.env.BACKEND_URL || 'http://node_app:9876';

// GET /api/employee/products — list products for the authenticated employee's store
export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    const res = await fetch(`${BACKEND}/api/employee/products`, {
      headers: { Authorization: auth },
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}

// POST /api/employee/products — create a product; storeId resolved server-side from JWT
export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization');
  if (!auth) return NextResponse.json({ error: 'No token' }, { status: 401 });
  try {
    // Forward multipart/form-data as-is (image upload)
    const formData = await request.formData();
    const res = await fetch(`${BACKEND}/api/employee/products`, {
      method: 'POST',
      headers: { Authorization: auth },
      body: formData,
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
}
