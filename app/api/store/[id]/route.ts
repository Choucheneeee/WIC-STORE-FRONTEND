// app/api/store/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid Authorization header' },
        { status: 401 }
      );
    }
    const token = authHeader.substring(7);

    // Forward the request to the backend
    const response = await fetch(`${BACKEND_URL}/api/store/mystore/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      let errorMessage = `Backend error: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.clone().json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        // ignore JSON parsing error
      }
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error fetching store by id:', error);
    if (error.code === 'ECONNREFUSED') {
      return NextResponse.json(
        { success: false, error: 'Backend service unavailable' },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}