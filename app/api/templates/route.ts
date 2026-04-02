import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

/**
 * GET /api/templates
 * Récupère la liste des templates actifs (public)
 */
export async function GET(request: NextRequest) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/templates`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // évite le cache pour avoir les données à jour
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erreur dans GET /api/templates:', error);
    return NextResponse.json(
      { message: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/templates
 * Crée un nouveau template (réservé aux administrateurs)
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Récupérer le token d'authentification (depuis le header Authorization)
    const authHeader = request.headers.get('Authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null;

    if (!token) {
      return NextResponse.json(
        { message: 'Non autorisé : token manquant' },
        { status: 401 }
      );
    }

    // 2. Lire le corps de la requête
    const body = await request.json();

    // 3. Envoyer la requête au backend avec le token
    const response = await fetch(`${BACKEND_URL}/api/templates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Erreur dans POST /api/templates:', error);
    return NextResponse.json(
      { message: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}