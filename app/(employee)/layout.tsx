'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import EmployeeSidebar from '@/components/employee/EmployeeSidebar';
import { EmployeeStoreProvider } from '@/context/EmployeeStoreContext';
import { useAuth } from '@/context/AuthContext';

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (loading) return;

    if (!user || user.user_type !== 'store_employee') {
      router.replace('/login/employee');
      return;
    }

    setChecked(true);
  }, [user, loading, router]);

  if (loading || !checked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="w-8 h-8 border-4 border-[#1A4D8C] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <EmployeeStoreProvider>
      <div className="flex min-h-screen bg-[#F8FAFC]">
        <EmployeeSidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </EmployeeStoreProvider>
  );
}
