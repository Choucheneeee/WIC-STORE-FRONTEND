import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(request: NextRequest) {



  try {
    const res = await fetch(`${BACKEND_URL}/api/categories`);
    if (!res.ok) {
      console.error('Failed to fetch categories:', res.statusText);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch categories' },
        { status: res.status }
      );
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: 'Error fetching categories' },
      { status: 500 }
    );
  }
}