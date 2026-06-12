import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

// GET /api/store/check-subdomain?subdomain=foo[&excludeStoreId=3]
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    // Forward all query params as-is
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();

    const response = await fetch(`${BACKEND_URL}/api/store/check-subdomain?${qs}`, {
      headers: { Authorization: authHeader },
    });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Proxy error GET /api/store/check-subdomain:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
