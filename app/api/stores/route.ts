// /app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Use environment variable or service name in Docker
const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(request: NextRequest) {
  try {
    const { nameSt, adress, adminId, category, phone } = await request.json();
    
    console.log("Received store data:", { nameSt, adress, adminId, category, phone });
    
    console.log(`Attempting to store user at backend URL: ${BACKEND_URL}`);
    const createStoreresponse = await fetch(`${BACKEND_URL}/api/store/createStore`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nameSt, adress, adminId, category, phone: phone }),
    });
    
    if (!createStoreresponse.ok) {
      const errorText = await createStoreresponse.text();
      console.error('Backend error:', errorText);
      return NextResponse.json(
        { success: false, error: 'createStore failed' },
        { status: createStoreresponse.status }
      );
    }

    const responseData = await createStoreresponse.json();
    console.log("store API response:", responseData);
    
    return NextResponse.json({ 
      success: true, 
      message: 'store successful',
      user: responseData 
    });
    
  } catch (error: any) {
    console.error('store error:', error);
    
    // Check if it's a connection error
    if (error.code === 'ECONNREFUSED') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Backend service is unavailable. Please check if backend is running.' 
        },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'store failed' 
      },
      { status: 500 }
    );
  }
}