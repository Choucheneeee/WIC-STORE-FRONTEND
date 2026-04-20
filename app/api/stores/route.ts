import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(request: NextRequest) {
  try {
    // Get the token from the request headers
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid Authorization header' },
        { status: 401 }
      );
    }
    const token = authHeader.substring(7); // Remove 'Bearer '

    // Parse the full payload sent from the frontend form
    const payload = await request.json();

    // Validate required fields (matching backend expectations)
    const { name, address, ville, description, categorie_id } = payload;
    if (!name || !address || !ville || !description || !categorie_id) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, address, ville, description, categorie_id' },
        { status: 400 }
      );
    }

    // Forward the request to the backend, including the token and all fields
    const backendResponse = await fetch(`${BACKEND_URL}/api/store/createStore`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload), // send everything (name, address, ville, description, phone, latitude, longitude, categorie_id)
    });

    const responseData = await backendResponse.json().catch(() => ({}));

    if (!backendResponse.ok) {
      console.error('Backend error:', responseData);
      return NextResponse.json(
        { success: false, error: responseData.message || 'Store creation failed' },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: responseData.message || 'Store created successfully',
      store: responseData.store,
    });
  } catch (error: any) {
    console.error('Store API error:', error);
    if (error.code === 'ECONNREFUSED') {
      return NextResponse.json(
        { success: false, error: 'Backend service unavailable' },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}