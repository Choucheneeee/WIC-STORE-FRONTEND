'use client';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, LogOut, Store, Tags } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const NAV = [
  { href: '/employee/dashboard', label: 'Dashboard',  icon: LayoutDashboard },
  { href: '/employee/products',  label: 'Products',   icon: Package },
  { href: '/employee/categorie', label: 'Categories', icon: Tags },
];

export default function EmployeeSidebar() {
  const pathname = usePathname();
  const router   = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/login/employee');
  };

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-gray-100 shadow-sm flex flex-col flex-shrink-0">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#1A4D8C] flex items-center justify-center">
            <Store className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1A4D8C] leading-tight">WIC Store</p>
            <p className="text-xs text-gray-400 leading-tight">Employee Portal</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <button
              key={href}
              onClick={() => router.push(href)}
              className={[
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                active
                  ? 'bg-[#EBF2FC] text-[#1A4D8C] font-semibold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-[#1A4D8C]',
              ].join(' ')}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  );
}
