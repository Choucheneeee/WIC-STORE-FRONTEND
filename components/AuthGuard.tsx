'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { checkPathAccess } from '@/lib/auth';

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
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
        router.push('/login');
        return;
      }

      if (!access.allowed && access.redirectUrl) {
        // Wrong role → redirect to their own dashboard
        router.push(access.redirectUrl);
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