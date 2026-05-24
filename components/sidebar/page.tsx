"use client";

import { useAuth } from "@/context/AuthContext";
import {
  FaStore,
  FaPlus,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const { logout } = useAuth();
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/adminstore/dashboard/mes-stores",
      label: "Mes Stores",
      icon: <FaStore />,
    },
    {
      href: "/adminstore/dashboard/ajouter-store",
      label: "Ajouter Store",
      icon: <FaPlus />,
    },
    {
      href: "/adminstore/dashboard/profile",
      label: "Profil",
      icon: <FaUser />,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#0F172A]/95 backdrop-blur-xl border-r border-white/10 text-white flex flex-col justify-between shadow-2xl z-50">

      {/* Background Effects */}
      <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-[-80px] left-[-80px]"></div>
      <div className="absolute w-72 h-72 bg-red-500/10 rounded-full blur-3xl bottom-[-100px] right-[-100px]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">

        {/* Logo */}
        <div className="flex justify-center items-center py-8 border-b border-white/10">
          <Image
            src="/logo.webp"
            alt="WIC-STORE Logo"
            width={160}
            height={60}
            className="object-contain"
            priority
          />
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-6 overflow-y-auto">
          <ul className="space-y-3">

            {menuItems.map((item) => {
              const active = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                      
                      ${
                        active
                          ? "bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] shadow-lg shadow-blue-500/30"
                          : "hover:bg-white/10"
                      }
                    `}
                  >
                    <span
                      className={`text-xl transition ${
                        active
                          ? "text-white"
                          : "text-blue-200 group-hover:text-white"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span
                      className={`font-medium tracking-wide ${
                        active ? "text-white" : "text-blue-100"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}

          </ul>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-red-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 font-semibold"
          >
            <FaSignOutAlt />
            Déconnexion
          </button>
        </div>
      </div>
    </aside>
  );
}