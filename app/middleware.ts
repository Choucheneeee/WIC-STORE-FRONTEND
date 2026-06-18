import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { checkPathAccess } from '@/lib/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // ─── 0. Skip static assets and API routes ────────────────────────────────
  const isStaticAsset =
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/sitemap.xml') ||
    pathname.startsWith('/robots.txt') ||
    pathname.startsWith('/api');

  if (isStaticAsset) {
    return NextResponse.next();
  }

  // ─── 1. SUBDOMAIN REWRITE (public storefront) ────────────────────────────
  const host = request.headers.get('host') || '';
  const hostWithoutPort = host.split(':')[0];
  const hostParts = hostWithoutPort.split('.');
  let subdomain: string | null = null;

  // Detect subdomain for any domain ending with .wic-store.com (including .local.wic-store.com)
  if (hostWithoutPort.includes('wic-store.com')) {
    // For host like "exemple.local.wic-store.com" → parts = [exemple, local, wic-store, com]
    if (hostParts.length >= 3) {
      const candidate = hostParts[0];
      if (candidate !== 'www' && candidate !== 'wic-store') {
        subdomain = candidate;
      }
    }
  }
  // Also support "exemple.localhost" for local testing without .wic-store.com
  else if (hostWithoutPort.endsWith('.localhost') || hostWithoutPort === 'localhost') {
    if (hostParts.length >= 2) {
      const candidate = hostParts[0];
      if (candidate !== 'www') {
        subdomain = candidate;
      }
    }
  }

  // Log for debugging
  console.log('[Middleware] pathname:', pathname, 'host:', host, 'subdomain:', subdomain);

  const isAdminOrAuth =
    pathname.startsWith('/adminstore') ||
    pathname === '/login' ||
    pathname === '/register';

  // Rewrite if:
  // - we have a subdomain
  // - not an admin/auth path
  // - not already on the subdomain page (avoid loop)
  if (subdomain && !isAdminOrAuth && !pathname.startsWith(`/${subdomain}`)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${subdomain}`;
    console.log('[Middleware] Rewriting to:', url.pathname);
    return NextResponse.rewrite(url);
  }

  // ─── 2. AUTHENTICATION CHECKS (original) ──────────────────────────────────
  let userType: string | undefined = undefined;

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { user_type: string };
      userType = decoded.user_type;

      const authPaths = ['/login', '/register'];
      if (authPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.redirect(new URL(`/${userType}/dashboard`, request.url));
      }
    } catch (error) {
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
    '/', // ✅ Explicitly match root
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};