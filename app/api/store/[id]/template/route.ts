import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function PUT(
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
    const body = await request.json();
    const { template_id } = body;

    if (!template_id) {
      return NextResponse.json(
        { success: false, error: 'template_id is required' },
        { status: 400 }
      );
    }

    // Forward to your backend – adjust the URL if needed
    const response = await fetch(`${BACKEND_URL}/api/store/${params.id}/template`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ template_id }),
    });

    if (!response.ok) {
      let errorMessage = `Backend error: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.clone().json();
        errorMessage = errorData.message || errorMessage;
      } catch {}
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error updating store template:', error);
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

    const response = await fetch(`${BACKEND_URL}/api/store/${params.id}/template`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      let errorMessage = `Backend error: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.clone().json();
        errorMessage = errorData.message || errorMessage;
      } catch {}
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error fetching store template:', error);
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