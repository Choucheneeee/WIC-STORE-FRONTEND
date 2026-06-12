"use client";

import { useAuth } from "@/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Map URL prefixes to the user_type required to access them
const PROTECTED_ROUTES: Record<string, string[]> = {
  "/adminwic": ["adminwic"],
  "/adminstore": ["adminstore"],
  "/employee": ["store_employee"],
};

// Public pages that don't require authentication
const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/LoginAdminWic",
  "/forgot-password",
];

// Public sub-paths (prefixes)
const PUBLIC_PREFIXES = [
  "/employee/register",
  "/employee/login",
  "/store",          // public storefront — no auth required
];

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
    if (!pathname) return;

    // 1. Check if current page is public
    const isPublicPage =
      PUBLIC_PATHS.includes(pathname) ||
      PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix));

    if (isPublicPage) {
      // /store/* is public for everyone — authenticated users can view their
      // own storefront without being bounced back to the dashboard.
      const isStorefront = pathname.startsWith('/store');
      if (user && !isStorefront) {
        if (user.user_type === "adminwic") {
          router.replace("/adminwic/dashboard/mes-stores");
        } else if (user.user_type === "adminstore") {
          router.replace("/adminstore/dashboard/mes-stores");
        } else if (user.user_type === "store_employee") {
          router.replace("/employee/dashboard");
        }
      }
      return;
    }

    // 2. Check if current page is a protected route
    const matchedPrefix = Object.keys(PROTECTED_ROUTES).find((prefix) =>
      pathname.startsWith(prefix)
    );

    if (matchedPrefix) {
      // Protected route - must be logged in
      if (!user) {
        router.replace("/login");
        return;
      }

      // Check if user's type matches the required type for this route
      const allowedTypes = PROTECTED_ROUTES[matchedPrefix];
      if (!allowedTypes.includes(user.user_type)) {
        // User is logged in but doesn't have access to this section
        // Redirect to their own dashboard
        if (user.user_type === "adminwic") {
          router.replace("/adminwic/dashboard/mes-stores");
        } else if (user.user_type === "adminstore") {
          router.replace("/adminstore/dashboard/mes-stores");
        } else if (user.user_type === "store_employee") {
          router.replace("/employee/dashboard");
        } else {
          router.replace("/");
        }
        return;
      }
    }

    // 3. If not public and not a known protected route, still require auth
    // (for any other routes under /profile, /settings, etc.)
    if (!matchedPrefix && !isPublicPage) {
      if (!user) {
        router.replace("/login");
        return;
      }
    }
  }, [user, loading, pathname, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}