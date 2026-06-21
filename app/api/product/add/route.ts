import { NextRequest, NextResponse } from "next/server";
const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

export async function POST(request: NextRequest) {
  try {
    // Get the token from the request headers
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid Authorization header' },
        { status: 401 }
      );
    }
    const token = authHeader.substring(7); // Remove 'Bearer '

    

    // Parse form data
    const formData = await request.formData();
    const storeId = formData.get('storeId');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'storeId is required' },
        { status: 400 }
      );
    }

    // Create a new FormData to forward (excluding storeId from body)
    const forwardFormData = new FormData();
    const name = formData.get('name');
    const price = formData.get('price');
    const stock = formData.get('stock');
    const description = formData.get('description');
    const image = formData.get('image');
    const categoryId = formData.get('categoryId');
    if (categoryId) forwardFormData.append('categoryId', categoryId);

    if (name) forwardFormData.append('name', name);
    if (price) forwardFormData.append('price', price);
    if (stock) forwardFormData.append('stock', stock);
    if (description) forwardFormData.append('description', description);
    if (image) forwardFormData.append('image', image);

    
    const backendUrl = `${BACKEND_URL}/api/product/${storeId}/products`;
    const backendResponse = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: forwardFormData,
    });

    const responseData = await backendResponse.json().catch(() => ({}));
    if (!backendResponse.ok) {
      console.error('Backend error:', responseData);
      return NextResponse.json(
        { success: false, error: responseData.message || 'Product creation failed' },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: responseData.message || 'Product created successfully',
      product: responseData.product,
    });
  } catch (error: any) {
    console.error('Product API error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
