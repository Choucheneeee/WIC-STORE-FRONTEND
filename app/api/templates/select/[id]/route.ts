import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: templateId } = await params; // ✅ await params

    const authHeader = request.headers.get('Authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null;

    if (!token) {
      return NextResponse.json(
        { error: 'Non autorisé : token manquant' },
        { status: 401 }
      );
    }

    const body = await request.json();
    if (!body.store_id) {
      return NextResponse.json(
        { error: 'store_id est requis' },
        { status: 400 }
      );
    }

    const response = await fetch(`${BACKEND_URL}/api/store/select/${templateId}`, {

      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    // ✅ Handle non-JSON responses gracefully
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    } else {
      const text = await response.text();
      console.error('Backend returned non-JSON:', text.slice(0, 200));
      return NextResponse.json(
        { error: 'Le backend a répondu avec un format invalide' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Erreur dans POST /api/templates/select/[id]:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}