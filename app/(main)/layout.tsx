'use client';

import { usePathname } from 'next/navigation';
import Sidebar from '@/components/sidebar/page';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Routes où la sidebar ne doit pas s'afficher
  const noSidebarPatterns = [
    /^\/adminstore\/dashboard\/mes-stores\/[^/]+\/[^/]+$/, // /mes-stores/:userId/:storeId
  ];

  const shouldShowSidebar = !noSidebarPatterns.some((pattern) => pattern.test(pathname));

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {shouldShowSidebar && <Sidebar />}
      <main className={`flex-1 ${!shouldShowSidebar ? 'w-full' : 'min-w-0'}`}>
        {children}
      </main>
    </div>
  );
}
