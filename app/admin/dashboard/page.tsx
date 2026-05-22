// app/admin/dashboard/page.tsx
"use client";
import { useSearchParams } from "next/navigation";
import StatsCards from "@/components/AdminWic/StatsCards";
import Chart from "@/components/AdminWic/Chart";
import StoreAdminsTable from "@/components/AdminWic/StoreAdminTable";
import StoresTable from "@/components/AdminWic/StoresTable";
import NotificationsList from "@/components/AdminWic/NotificationsDropdown";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  return (
    <div className="space-y-5">
      {/* Header – no top margin or padding */}
      <div className="mt-0 pt-0">
        <h1 className="text-2xl font-bold text-[#1A4D8C] mt-0">Dashboard</h1>
        <p className="text-sm text-[#334155]/70">Welcome back, Super Admin</p>
      </div>

      <StatsCards />
      <Chart />

      {(!tab || tab === "dashboard") && (
        <div className="space-y-5">
          <StoreAdminsTable />
          <StoresTable />
        </div>
      )}
      {tab === "admins" && <StoreAdminsTable />}
      {tab === "stores" && <StoresTable />}
      {tab === "notifications" && <NotificationsList />}
    </div>
  );
}