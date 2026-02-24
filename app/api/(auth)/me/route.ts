import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ user: null });
  }

  try {
    // Adjust the authorization method based on your backend (Bearer token or cookie)
    const response = await fetch(`${BACKEND_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`, // or 'Cookie' if needed
      },
    });

    if (!response.ok) {
      // Token invalid/expired – clear it
      const res = NextResponse.json({ user: null });
      res.cookies.delete('token');
      return res;
    }

    const user = await response.json();
    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error in /api/auth/me:', error);
    return NextResponse.json({ user: null }, { status: 500 });
  }
}