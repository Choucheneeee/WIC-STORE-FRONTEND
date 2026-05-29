// components/AdminWic/StoresTable.tsx
"use client";
import { useState } from "react";
import { Store, Eye, Edit, Trash2 } from "lucide-react";
import CreateStoreModal from "./CreateStoreModal";

const initialStores = [
  { id: 1, name: "Fashion Hub", admin: "John Doe", products: 124, status: "active", created: "2025-01-10" },
  { id: 2, name: "Tech World", admin: "Jane Smith", products: 89, status: "active", created: "2025-01-15" },
  { id: 3, name: "Home & Living", admin: "Mike Johnson", products: 56, status: "inactive", created: "2025-02-01" },
];

export default function StoresTable() {
  const [stores, setStores] = useState(initialStores);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const deleteStore = (id: number) => {
    if (confirm("Delete this store permanently? This will also remove all associated products and admins.")) {
      setStores(stores.filter(store => store.id !== id));
    }
  };

  const refreshStores = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/admin/stores", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setStores(data);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center flex-wrap gap-2">
        <h3 className="text-md font-semibold text-[#1A4D8C]">Stores</h3>
        <button className="bg-[#1A4D8C] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-opacity-90 transition shadow-sm" onClick={() => setIsCreateModalOpen(true)}>
          + Create Store
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-[#334155]">
            <tr>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Store Name</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Admin</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Products</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Created</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stores.map((store) => (
              <tr key={store.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-3 whitespace-nowrap font-medium flex items-center gap-2">
                  <Store className="h-4 w-4 text-[#1A4D8C]" />
                  {store.name}
                </td>
                <td className="px-5 py-3 whitespace-nowrap">{store.admin}</td>
                <td className="px-5 py-3 whitespace-nowrap">{store.products}</td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    store.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {store.status}
                  </span>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">{store.created}</td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button className="p-1 rounded-md hover:bg-gray-100"><Eye className="h-4 w-4 text-gray-600" /></button>
                    <button className="p-1 rounded-md hover:bg-gray-100"><Edit className="h-4 w-4 text-[#1A4D8C]" /></button>
                    <button onClick={() => deleteStore(store.id)} className="p-1 rounded-md hover:bg-gray-100"><Trash2 className="h-4 w-4 text-[#FF6B6B]" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CreateStoreModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onStoreCreated={refreshStores}
      />
    </div>
  );
}