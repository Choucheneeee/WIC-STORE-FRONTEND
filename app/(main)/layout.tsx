'use client';

import { usePathname } from 'next/navigation';
import Sidebar from '@/components/sidebar/page';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Pages sans sidebar
  const noSidebarPatterns = [
    /^\/adminstore\/dashboard\/mes-stores\/[^/]+\/[^/]+$/,
  ];

  const shouldShowSidebar = !noSidebarPatterns.some((pattern) =>
    pattern.test(pathname)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB]">
      
      {/* Sidebar */}
      {shouldShowSidebar && <Sidebar />}

      {/* Main content */}
      <main
        className={`
          min-h-screen transition-all duration-300
          ${shouldShowSidebar ? 'ml-[290px]' : 'w-full'}
        `}
      >
        {children}
      </main>
    </div>
  );
}