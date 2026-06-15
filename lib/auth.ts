export const rolePathMap: Record<string, string> = {
  '/adminwic': 'adminwic',
  '/adminstore': 'adminstore',
  '/employee': 'employee',
};

export interface AccessCheckResult {
  isProtected: boolean;
  allowed: boolean;
  redirectUrl?: string;
}

export function checkPathAccess(pathname: string, userType?: string): AccessCheckResult {
  // Check if current path requires authentication
  const isProtected = Object.keys(rolePathMap).some(prefix =>
    pathname.startsWith(prefix)
  ) || pathname.startsWith('/profile');

  if (!isProtected) {
    return { isProtected, allowed: true };
  }

  if (!userType) {
    return { isProtected, allowed: false };
  }

  // Check role-specific access permissions
  for (const [prefix, requiredType] of Object.entries(rolePathMap)) {
    if (pathname.startsWith(prefix)) {
      if (userType !== requiredType) {
        return { isProtected, allowed: false, redirectUrl: `/${userType}/dashboard` };
      }
      break;
    }
  }

  return { isProtected, allowed: true };
}
