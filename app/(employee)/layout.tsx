'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import EmployeeSidebar from '@/components/employee/EmployeeSidebar';

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('user');
    if (!raw) { router.replace('/login/employee'); return; }
    try {
      const user = JSON.parse(raw);
      if (user.user_type !== 'store_employee') {
        router.replace('/login/employee');
        return;
      }
    } catch {
      router.replace('/login/employee');
      return;
    }
    setChecked(true);
  }, [router]);

  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="w-8 h-8 border-4 border-[#1A4D8C] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <EmployeeSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
