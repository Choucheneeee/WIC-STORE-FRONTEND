import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Use the backend service name if both are in Docker Compose
    const backendUrl = process.env.BACKEND_URL || 'http://node_app:9876'; 
    const response = await fetch(`${backendUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Backend logout failed');
    }

    const data = await response.json();
    const res = NextResponse.json(data, { status: 200 });
    res.cookies.delete('token');
    return res;
  } catch (error) {
    console.error('Logout proxy error:', error);
    // Even if backend fails, return success so frontend clears storage
    const res = NextResponse.json({ message: 'Logout successful' }, { status: 200 });
    res.cookies.delete('token');
    return res;
  }
}