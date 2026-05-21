"use client";
import { useSearchParams } from "next/navigation";
import StatsCards from "@/components/AdminWic/StatsCards";
import Chart from "@/components/AdminWic/Chart";
import StoreAdminsTable from "@/components/AdminWic/StoreAdminTable";
import StoresTable from "@/components/AdminWic/StoresTable";
import NotificationsDropdown from "@/components/AdminWic/NotificationsDropdown";
import { Bell } from "lucide-react";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1A4D8C]">Dashboard</h1>
          <p className="text-sm text-[#334155]/70">Welcome back, Super Admin</p>
        </div>
        <NotificationsDropdown />
      </div>

      <StatsCards />
      <Chart />

      {(!tab || tab === "dashboard") && (
        <div className="space-y-8">
          <StoreAdminsTable />
          <StoresTable />
        </div>
      )}
      {tab === "admins" && <StoreAdminsTable />}
      {tab === "stores" && <StoresTable />}
      {tab === "notifications" && (
        <div className="card p-6 text-center">
          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold">Notifications Center</h3>
          <p className="text-sm text-gray-500">Check the bell icon for real‑time updates.</p>
        </div>
      )}
    </div>
  );
}