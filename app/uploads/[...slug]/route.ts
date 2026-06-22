import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://app:9876';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const imagePath = slug.join('/');
  const backendUrl = `${BACKEND_URL}/uploads/${imagePath}`;
  console.log('[app/uploads/[...slug]/route.ts] Proxying to:', backendUrl);

  try {
    const res = await fetch(backendUrl);
    if (!res.ok) {
      return new NextResponse('Not found', { status: 404 });
    }

    const blob = await res.blob();
    const headers = new Headers();
    res.headers.forEach((value, key) => {
      headers.set(key, value);
    });

    return new NextResponse(blob, {
      status: res.status,
      headers,
    });
  } catch (error) {
    console.error('[app/uploads/[...slug]/route.ts] Proxy error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
