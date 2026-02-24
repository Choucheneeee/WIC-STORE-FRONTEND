import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

const rolePathMap: Record<string, string> = {
  '/adminwic': 'adminwic',
  '/adminstore': 'adminstore',
  '/employee': 'employee',
};

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Protected routes (any role)
  const isProtected = Object.keys(rolePathMap).some(prefix =>
    pathname.startsWith(prefix)
  ) || pathname.startsWith('/profile');

  // No token → redirect to login if protected
  if (isProtected && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { user_type: string };
      const userType = decoded.user_type;

      // Role‑specific path enforcement
      for (const [prefix, requiredType] of Object.entries(rolePathMap)) {
        if (pathname.startsWith(prefix)) {
          if (userType !== requiredType) {
            const destination = `/${userType}/dashboard`;
            return NextResponse.redirect(new URL(destination, request.url));
          }
          break;
        }
      }

      // Redirect authenticated users away from auth pages
      const authPaths = ['/login', '/register'];
      if (authPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.redirect(new URL(`/${userType}/dashboard`, request.url));
      }
    } catch (error) {
      // Invalid token – delete it and continue (allow access to public pages)
      const response = NextResponse.next();
      response.cookies.delete('token');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};