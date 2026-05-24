'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

const rolePathMap: Record<string, string> = {
  '/adminwic': 'adminwic',
  '/adminstore': 'adminstore',
  '/employee': 'employee',
};

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    // Public pages
    const publicPaths = ['/login', '/register', '/LoginAdminWic'];

    if (publicPaths.includes(pathname)) {
      if (user) {
        router.push(`/${user.user_type}/dashboard`);
      }
      return;
    }

    // Protected routes
    const isProtected =
      Object.keys(rolePathMap).some((prefix) =>
        pathname.startsWith(prefix)
      ) || pathname.startsWith('/profile');

    if (isProtected) {
      if (!user) {
        router.push('/login');
        return;
      }

      for (const [prefix, role] of Object.entries(rolePathMap)) {
        if (
          pathname.startsWith(prefix) &&
          user.user_type !== role
        ) {
          router.push(`/${user.user_type}/dashboard`);
          return;
        }
      }
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}