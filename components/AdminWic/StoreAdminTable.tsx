"use client";
import { useState } from "react";
import { Shield, ShieldOff, Mail, Trash2 } from "lucide-react";
import AddAdminModal from "./AddAdminModal";

const initialAdmins = [
  { id: 1, name: "John Doe", email: "john@wicstore.com", store: "Fashion Hub", status: "active", grantedAt: "2025-01-10" },
  { id: 2, name: "Jane Smith", email: "jane@wicstore.com", store: "Tech World", status: "active", grantedAt: "2025-01-15" },
  { id: 3, name: "Mike Johnson", email: "mike@wicstore.com", store: "Home & Living", status: "inactive", grantedAt: "2025-02-01" },
];

export default function StoreAdminsTable() {
  const [admins, setAdmins] = useState(initialAdmins);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const refreshAdmins = async () => {
    // fetch fresh data from API
    const token = localStorage.getItem("token");
    const res = await fetch("/api/admin/store-admins", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setAdmins(data);
  };
  const toggleStatus = (id: number) => {
    setAdmins(admins.map(admin =>
      admin.id === id ? { ...admin, status: admin.status === "active" ? "inactive" : "active" } : admin
    ));
  };

  const deleteAdmin = (id: number) => {
    if (confirm("Remove this store admin permanently?")) {
      setAdmins(admins.filter(admin => admin.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center flex-wrap gap-2">
        <h3 className="text-md font-semibold text-[#1A4D8C]">Store Admins</h3>
        <button className="bg-[#1A4D8C] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-opacity-90 transition shadow-sm" onClick={() => setIsAddModalOpen(true)}>
          
          + Add Admin
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-[#334155]">
            <tr>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Name</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Email</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Store</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Granted</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {admins.map((admin) => (
              <tr key={admin.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-3 whitespace-nowrap font-medium">{admin.name}</td>
                <td className="px-5 py-3 whitespace-nowrap">{admin.email}</td>
                <td className="px-5 py-3 whitespace-nowrap">{admin.store}</td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    admin.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {admin.status}
                  </span>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">{admin.grantedAt}</td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button onClick={() => toggleStatus(admin.id)} className="p-1 rounded-md hover:bg-gray-100" title={admin.status === "active" ? "Revoke" : "Grant"}>
                      {admin.status === "active" ? <ShieldOff className="h-4 w-4 text-[#FF6B6B]" /> : <Shield className="h-4 w-4 text-[#1A4D8C]" />}
                    </button>
                    <button className="p-1 rounded-md hover:bg-gray-100" title="Email">
                      <Mail className="h-4 w-4 text-gray-500" />
                    </button>
                    <button onClick={() => deleteAdmin(admin.id)} className="p-1 rounded-md hover:bg-gray-100" title="Delete">
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddAdminModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdminAdded={refreshAdmins}
      />
    </div>
  );
}