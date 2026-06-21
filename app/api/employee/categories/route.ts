import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(request: NextRequest) {
  try {
    const storeId = request.nextUrl.searchParams.get('storeId');
    console.log('DEBUG [Frontend GET /api/employee/categories]: storeId from req:', storeId);
    
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.substring(7);

    let url = `${BACKEND_URL}/api/employee/categories`;
    if (storeId) {
      url += `?storeId=${storeId}`;
    }
    console.log('DEBUG [Frontend GET /api/employee/categories]: proxying to URL:', url);

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    console.log('DEBUG [Frontend GET /api/employee/categories]: backend returned status:', response.status, 'data:', data);
    
    return NextResponse.json(data, { status: response.status });
  } catch (e) {
    console.error('DEBUG [Frontend GET /api/employee/categories]: error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const storeId = request.nextUrl.searchParams.get('storeId');
    console.log('DEBUG [Frontend POST /api/employee/categories]: storeId from req:', storeId);
    
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.substring(7);
    const body = await request.json();
    console.log('DEBUG [Frontend POST /api/employee/categories]: request body:', body);

    let url = `${BACKEND_URL}/api/employee/categories`;
    if (storeId) {
      url += `?storeId=${storeId}`;
    }
    console.log('DEBUG [Frontend POST /api/employee/categories]: proxying to URL:', url);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    console.log('DEBUG [Frontend POST /api/employee/categories]: backend returned status:', response.status, 'data:', data);
    
    return NextResponse.json(data, { status: response.status });
  } catch (e) {
    console.error('DEBUG [Frontend POST /api/employee/categories]: error:', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
