"use client";

import { useAuth } from '@/context/AuthContext';
import { FaStore, FaPlus, FaUser, FaSignOutAlt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function Sidebar() {
  const { logout } = useAuth();
  return (
    <div className="h-screen w-64 bg-[#1A4D8C] text-white flex flex-col justify-between shadow-lg">
      {/* Logo */}
      <div className="flex justify-center py-6 px-4">
        <Image
          src="/logo.webp"
          alt="WIC-STORE Logo"
          width={150}
          height={50}
          className="h-auto w-auto object-contain"
          priority
        />
      </div>

      {/* Menu items */}
      <div className="flex-1 mt-4">
        <ul className="space-y-2">
          <Link href="/adminstore/dashboard/mes-stores" className="w-full">
          <li className="flex items-center px-6 py-3 hover:bg-blue-700 cursor-pointer rounded-lg transition">
            <FaStore className="mr-3 text-lg" />
            
              Mes Storeeee
            
          </li>
          </Link>
          <Link href="/adminstore/dashboard/ajouter-store" className="w-full">
          <li className="flex items-center px-6 py-3 hover:bg-blue-700 cursor-pointer rounded-lg transition">
            <FaPlus className="mr-3 text-lg" />
            
              Ajouter un Store
            
          </li>
          </Link>

          <Link href="/adminstore/dashboard/profile" className="w-full">
          <li className="flex items-center px-6 py-3 hover:bg-blue-700 cursor-pointer rounded-lg transition">
            <FaUser className="mr-3 text-lg" />
          
            Profile
            
            
          </li>
          </Link>

        </ul>
      </div>

      {/* Logout */}
      <div className="mb-6 px-4">
        <button
  onClick={logout}
  className="flex items-center w-full px-4 py-3 bg-[#FF6B6B] hover:bg-red-400 text-white rounded-lg transition transform hover:scale-105"
>
  <FaSignOutAlt className="mr-3 text-lg" />
  Déconnexion
</button>
      </div>
    </div>
  );
}