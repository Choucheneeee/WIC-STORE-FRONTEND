import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:9876';

export async function POST(request: NextRequest) {
  try {
    const { name, prenom, tel, email, password } = await request.json();

    // Map frontend field names to backend expectations
    const response = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        prenom,
        phone: tel,      // backend expects "phone"
        email,
        password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: data.message || 'Registration failed' },
        { status: response.status }
      );
    }

    // Set HTTP‑only cookie if token is returned
    const res = NextResponse.json({ success: true, ...data });
    if (data.token) {
      res.cookies.set({
        name: 'token',
        value: data.token,
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });
    }

    return res;
  } catch (error: any) {
    console.error('Register API error:', error);
    return NextResponse.json(
      { success: false, error: 'Service unavailable' },
      { status: 503 }
    );
  }
}