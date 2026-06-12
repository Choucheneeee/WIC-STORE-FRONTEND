import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) {
    return NextResponse.json({ error: 'No token provided' }, { status: 401 });
  }

  const formData = await request.formData();
  const backendRes = await fetch(`${BACKEND_URL}/api/admin/store-admins`, {
    method: 'POST',
    headers: { Authorization: authHeader },
    body: formData,
  });

  const data = await backendRes.json();
  return NextResponse.json(data, { status: backendRes.status });
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) {
    return NextResponse.json({ error: 'No token provided' }, { status: 401 });
  }

  const backendRes = await fetch(`${BACKEND_URL}/api/admin/store-admins`, {
    headers: { Authorization: authHeader },
  });

  const data = await backendRes.json();
  return NextResponse.json(data, { status: backendRes.status });
}
