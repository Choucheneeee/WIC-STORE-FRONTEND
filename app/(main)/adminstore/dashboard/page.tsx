import { redirect } from 'next/navigation';

export default function DashboardHome() {
  redirect('/adminstore/dashboard/mes-stores');
}