import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { checkPathAccess, getDashboardRoute } from '@/lib/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  let userType: string | undefined = undefined;

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { user_type: string };
      userType = decoded.user_type;

      // Redirect authenticated users away from auth/login pages
      const authPaths = ['/login', '/register'];
      if (authPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.redirect(
          new URL(getDashboardRoute(userType), request.url)
        );
      }
    } catch {
      const response = NextResponse.next();
      response.cookies.delete('token');
      return response;
    }
  }

  const access = checkPathAccess(pathname, userType);

  if (access.isProtected) {
    if (!userType) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!access.allowed && access.redirectUrl) {
      return NextResponse.redirect(new URL(access.redirectUrl, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
