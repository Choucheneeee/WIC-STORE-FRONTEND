"use client";
import { Store, Eye, Edit, Trash2 } from "lucide-react";

const stores = [
  { id: 1, name: "Fashion Hub", admin: "John Doe", products: 124, status: "active", created: "2025-01-10" },
  { id: 2, name: "Tech World", admin: "Jane Smith", products: 89, status: "active", created: "2025-01-15" },
  { id: 3, name: "Home & Living", admin: "Mike Johnson", products: 56, status: "inactive", created: "2025-02-01" },
];

export default function StoresTable() {
  return (
    <div className="card overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#1A4D8C]">Stores</h3>
        <button className="btn-primary text-sm py-2">+ Create Store</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Store Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Admin</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Products</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Created</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {stores.map((store) => (
              <tr key={store.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center gap-2">
                  <Store className="h-4 w-4 text-[#1A4D8C]" /> {store.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{store.admin}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{store.products}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    store.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {store.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{store.created}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button className="p-1 rounded-lg hover:bg-gray-100"><Eye className="h-5 w-5 text-gray-600" /></button>
                    <button className="p-1 rounded-lg hover:bg-gray-100"><Edit className="h-5 w-5 text-[#1A4D8C]" /></button>
                    <button className="p-1 rounded-lg hover:bg-gray-100"><Trash2 className="h-5 w-5 text-[#FF6B6B]" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}