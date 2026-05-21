'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';


const rolePathMap: Record<string, string> = {
  '/adminwic': 'adminwic',
  '/adminstore': 'adminstore',
  '/employee': 'employee',
};

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

   // Public admin login page
  if (pathname === "/LoginAdminWic") {
    return <>{children}</>;
  }

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  // if (!user) {
  //   if (pathname.startsWith("/admin")) {
  //     window.location.href = "/LoginAdminWic";
  //   } else {
  //     window.location.href = "/login";
  //   }
  //   return null;
  // }

  useEffect(() => {
    if (loading) return;

    // Check if the current path requires authentication
    const isProtected = Object.keys(rolePathMap).some(prefix =>
      pathname.startsWith(prefix)
    ) || pathname.startsWith('/profile');

    if (isProtected) {
      if (!user) {
        // Not logged in → redirect to login
        router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        return;
      }

      // Check role‑specific access
      for (const [prefix, requiredType] of Object.entries(rolePathMap)) {
        if (pathname.startsWith(prefix)) {
          if (user.user_type !== requiredType) {
            // Wrong role → redirect to their own dashboard
            router.push(`/${user.user_type}/dashboard`);
          }
          break;
        }
      }
    }

    // If user is logged in and tries to access login/register, redirect to dashboard
    const authPaths = ['/login', '/register'];
    if (user && authPaths.some(path => pathname.startsWith(path))) {
      router.push(`/${user.user_type}/dashboard`);
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return <div>Loading...</div>; // Or a spinner
  }

  return <>{children}</>;
}

