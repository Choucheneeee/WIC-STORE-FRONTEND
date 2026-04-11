import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { success: false, error: 'Missing or invalid Authorization header' },
                { status: 401 }
            );
        }
        const token = authHeader.substring(7);

        const response = await fetch(`${BACKEND_URL}/api/store/mystores`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
            let errorMessage = `Backend error: ${response.status} ${response.statusText}`;
            try {
                // Clone pour ne pas consommer le body original
                const cloned = response.clone();
                const errorData = await cloned.json();
                errorMessage = errorData.message || errorMessage;
            } catch {
                // Si le corps n'est pas du JSON, on garde le message par défaut
            }
            return NextResponse.json({ success: false, error: errorMessage }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error: any) {
        console.error('Error fetching store:', error);
        if (error.code === 'ECONNREFUSED') {
            return NextResponse.json({ success: false, error: 'Backend service unavailable' }, { status: 503 });
        }
        return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
    }
}