// /app/api/register/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Use environment variable or service name in Docker
const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, prenom, tel } = await request.json();
    
    console.log("Received registration data:", { email, password, name, prenom, tel });
    
    console.log(`Attempting to register user at backend URL: ${BACKEND_URL}`);
    const registerresponse = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, name, prenom, phone: tel }),
    });
    
    if (!registerresponse.ok) {
      const errorText = await registerresponse.text();
      console.error('Backend error:', errorText);
      return NextResponse.json(
        { success: false, error: 'Registration failed' },
        { status: registerresponse.status }
      );
    }

    const responseData = await registerresponse.json();
    console.log("Register API response:", responseData);
    
    return NextResponse.json({  
      success: true, 
      message: 'Registration successful',
      user: responseData 
    });
    
  } catch (error: any) {
    console.error('Registration error:', error);
    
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
        error: error.message || 'Registration failed' 
      },
      { status: 500 }
    );
  }
}