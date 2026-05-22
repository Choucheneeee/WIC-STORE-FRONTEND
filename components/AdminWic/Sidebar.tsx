"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Store,
  Bell,
  Settings,
  LogOut,
  X,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Store Admins", href: "/admin/dashboard?tab=admins", icon: Users },
  { name: "Stores", href: "/admin/dashboard?tab=stores", icon: Store },
  { name: "Notifications", href: "/admin/dashboard?tab=notifications", icon: Bell },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentTab = searchParams.get("tab");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/LoginAdminWic";
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1A4D8C] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">W</span>
          </div>

          <span className="font-bold text-lg text-[#1A4D8C]">
            AdminWicStore
          </span>
        </Link>

        <button
          onClick={onClose}
          className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
        >
          <X className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = (() => {
            // Dashboard main page
            if (item.href === "/admin/dashboard") {
              return (
                pathname === "/admin/dashboard" &&
                currentTab === null
              );
            }

            // Dashboard tabs
            if (item.href.includes("?tab=")) {
              const tabName = item.href.split("tab=")[1];
              return currentTab === tabName;
            }

            // Other standalone pages
            return pathname === item.href;
          })();

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-[#1A4D8C] text-white shadow-md"
                  : "text-[#334155] hover:bg-gray-100"
              }`}
            >
              <item.icon className="h-5 w-5" />

              <span className="font-medium text-sm">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-xl text-[#FF6B6B] hover:bg-red-50 transition-all text-sm"
        >
          <LogOut className="h-5 w-5" />

          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}