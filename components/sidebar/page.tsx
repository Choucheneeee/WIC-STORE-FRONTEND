"use client";

import { FaStore, FaPlus, FaUser, FaSignOutAlt } from "react-icons/fa";
import Link from "next/link";



export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-800 text-white flex flex-col justify-between">
      <div className="flex justify-center mt-1 mb-1">
        <img
          src="/wici.png" 
          alt="Logo"
          className="h-60 w-auto object-contain"
        />  
      </div >
        {/* Menu items */}
   
        <div className="mt-0">
            <ul className="space-y-4">
            <li className="flex items-center px-6 py-2 hover:bg-gray-700 cursor-pointer rounded">
                <FaStore className="mr-3" />
                Mes Store
            </li>
            <li className="flex items-center px-6 py-2 hover:bg-gray-700 cursor-pointer rounded">
                <FaPlus className="mr-3" />
                <Link href="/dashboard/ajouter-store">
                  Ajouter un Store </Link>
            </li>
            <li className="flex items-center px-6 py-2 hover:bg-gray-700 cursor-pointer rounded">
                <FaUser className="mr-3" />
                Profile
            </li>
            </ul>
        </div>


      {/* Logout at the bottom */}
      <div className="mb-6">
        <button className="flex items-center w-full px-6 py-2 hover:bg-red-600 cursor-pointer rounded">
          <FaSignOutAlt className="mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
}
