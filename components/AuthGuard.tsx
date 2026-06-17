'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { checkPathAccess, getDashboardRoute } from '@/lib/auth';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

   // Public admin login page
  if (pathname === "/LoginAdminWic") {
    return <>{children}</>;
  }

  useEffect(() => {
    if (loading) return;

    const access = checkPathAccess(pathname, user?.user_type);

    if (access.isProtected) {
      if (!user) {
        // Not logged in → redirect to login
        router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        return;
      }

      if (!access.allowed && access.redirectUrl) {
        // Wrong role → redirect to their own dashboard
        router.push(access.redirectUrl);
      }
    }

    // If user is logged in and tries to access login/register, redirect to their real dashboard
    const authPaths = ['/login', '/register'];
    if (user && authPaths.some(path => pathname.startsWith(path))) {
      router.push(getDashboardRoute(user.user_type));
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return <div>Loading...</div>; // Or a spinner
  }

  return <>{children}</>;
}

