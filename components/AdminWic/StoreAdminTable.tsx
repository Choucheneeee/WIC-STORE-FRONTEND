"use client";
import { useEffect, useState } from "react";
import { Shield, ShieldOff, Mail } from "lucide-react";

const mockAdmins = [
  { id: 1, name: "John Doe", email: "john@wicstore.com", store: "Fashion Hub", status: "active", grantedAt: "2025-01-10" },
  { id: 2, name: "Jane Smith", email: "jane@wicstore.com", store: "Tech World", status: "active", grantedAt: "2025-01-15" },
  { id: 3, name: "Mike Johnson", email: "mike@wicstore.com", store: "Home & Living", status: "inactive", grantedAt: "2025-02-01" },
];

//useEffect(() => {
  const fetchAdmins = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/admin/store-admins", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
 //   setAdmins(data);
  };
  fetchAdmins();
//}, []);

export default function StoreAdminsTable() {
  const [admins, setAdmins] = useState(mockAdmins);

  const toggleStatus = (id: number) => {
    setAdmins(admins.map(admin =>
      admin.id === id ? { ...admin, status: admin.status === "active" ? "inactive" : "active" } : admin
    ));
  };

  return (
    <div className="card overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#1A4D8C]">Store Admins</h3>
        <button className="btn-primary text-sm py-2">+ Add Admin</button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Store</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Granted</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-[#334155] uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {admins.map((admin) => (
              <tr key={admin.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{admin.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{admin.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{admin.store}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    admin.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {admin.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{admin.grantedAt}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => toggleStatus(admin.id)} className="p-1 rounded-lg hover:bg-gray-100" title={admin.status === "active" ? "Revoke Access" : "Grant Access"}>
                      {admin.status === "active" ? <ShieldOff className="h-5 w-5 text-[#FF6B6B]" /> : <Shield className="h-5 w-5 text-[#1A4D8C]" />}
                    </button>
                    <button className="p-1 rounded-lg hover:bg-gray-100" title="Send email">
                      <Mail className="h-5 w-5 text-gray-500" />
                    </button>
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