import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const response = await fetch(`${BACKEND_URL}/api/templates/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await response.json();
    console.log('Requête envoyée à l\'API backend pour GET /api/templates/[id]:', `${BACKEND_URL}/api/templates/${id}`);
    console.log('Réponse de l\'API backend pour GET /api/templates/[id]:', data);
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erreur dans GET /api/templates/[id]:', error);
    return NextResponse.json(
      { message: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}