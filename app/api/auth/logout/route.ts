import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Use the backend service name if both are in Docker Compose
    const backendUrl = process.env.BACKEND_URL || 'http://backend:5000'; 
    const response = await fetch(`${backendUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Backend logout failed');
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('Logout proxy error:', error);
    // Even if backend fails, return success so frontend clears storage
    return NextResponse.json({ message: 'Logout successful' }, { status: 200 });
  }
}