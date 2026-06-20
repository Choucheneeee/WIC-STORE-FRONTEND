"use client";

import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  Store, 
  Plus, 
  User, 
  LogOut, 
  Settings, 
  Palette, 
  Users, 
  Box
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Sidebar() {
  const { logout } = useAuth();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
   
    {
      id: "mes-stores",
      label: "Mes Boutiques",
      href: "/adminstore/dashboard/mes-stores",
      icon: Store,
    },
    {
      id: "ajouter-store",
      label: "Ajouter un Store",
      href: "/adminstore/dashboard/ajouter-store",
      icon: Plus,
    },
    {
      id: "profile",
      label: "Profile",
      href: "/adminstore/dashboard/profile",
      icon: User,
    },
    
    {
      id: "settings",
      label: "Paramètres",
      href: "/adminstore/dashboard/settings",
      icon: Settings,
    },
  ];

  const isActive = (href: string) => {
    if (href === '/adminstore/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className={`h-screen bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-72'}`}>
      {/* Logo & Brand Section */}
      <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
        {!collapsed && (
          <Link href="/adminstore/dashboard" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#1A4D8C] to-blue-700 flex items-center justify-center">
              <Store className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-gray-900">WIC-STORE</span>
              <span className="text-xs text-gray-500">Admin Panel</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <div className="flex items-center justify-center w-full">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#1A4D8C] to-blue-700 flex items-center justify-center">
              <Store className="h-5 w-5 text-white" />
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.id} href={item.href} className="block">
              <div
                className={`
                  group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive(item.href)
                    ? 'bg-[#1A4D8C]/10 text-[#1A4D8C]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon
                  className={`h-5 w-5 flex-shrink-0 ${isActive(item.href) ? 'text-[#1A4D8C]' : 'text-gray-400 group-hover:text-gray-600'}`}
                />
                {!collapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile & Logout Section */}
      <div className="mt-auto p-4 border-t border-gray-100">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          {!collapsed && (
            <div className="flex items-center gap-3 flex-1">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                <User className="h-5 w-5 text-[#1A4D8C]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-900">Admin User</span>
                <span className="text-xs text-gray-500">Administrateur</span>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
              <User className="h-5 w-5 text-[#1A4D8C]" />
            </div>
          )}
          <button
            onClick={logout}
            className="p-2 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all"
            title="Déconnexion"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
