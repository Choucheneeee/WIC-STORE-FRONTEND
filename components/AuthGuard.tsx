'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { checkPathAccess, getDashboardRoute } from '@/lib/auth';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    // Public admin login page - do nothing
    if (pathname === "/LoginAdminWic") return;

    const access = checkPathAccess(pathname, user?.user_type);

    if (access.isProtected) {
      if (!user) {
        // Not logged in → redirect to login
        router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        return;
      }

      if (!access.allowed && access.redirectUrl) {
        // Wrong role → redirect to their own dashboard
        router.replace(access.redirectUrl);
      }
    }

    // If user is logged in and tries to access any auth pages, redirect to their real dashboard
    const authPaths = ['/login', '/register', '/login/employee'];
    if (user && authPaths.some(path => pathname.startsWith(path))) {
      router.replace(getDashboardRoute(user.user_type));
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return <div>Loading...</div>; // Or a spinner
  }

  return <>{children}</>;
}

