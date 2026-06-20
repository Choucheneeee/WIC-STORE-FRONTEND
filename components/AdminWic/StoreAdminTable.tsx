"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Trash2, Loader2, Eye } from "lucide-react";
import AddAdminModal from "./AddAdminModal";

// ─── Shape mirrors backend getAdmins response ─────────────────────────────────
interface AdminRow {
  id: number;
  name: string | null;
  email: string;
  role: string;
  store: string;
  is_active: boolean;
  status: string;         // kept for backward compat — derived from is_active
  grantedAt: string;
  image: string | null;
}

// ─── Skeleton row ─────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      {[...Array(6)].map((_, i) => (
        <td key={i} className="px-5 py-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  );
}

// ─── Status toggle button (same pattern as StoresTable) ───────────────────────
function AdminStatusToggle({
  userId,
  isActive,
  onToggled,
}: {
  userId: number;
  isActive: boolean;
  onToggled: (id: number, newStatus: boolean) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (loading) return;

    const nextStatus = !isActive;

    // Optimistic update
    onToggled(userId, nextStatus);
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ is_active: nextStatus }),
      });

      if (!res.ok) {
        // Revert on failure
        onToggled(userId, isActive);
        console.error("Failed to update admin status");
      }
    } catch {
      // Revert on network error
      onToggled(userId, isActive);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      title={isActive ? "Click to deactivate" : "Click to activate"}
      className={[
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        "border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1",
        loading
          ? "opacity-60 cursor-wait"
          : "cursor-pointer hover:opacity-80 active:scale-95",
        isActive
          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 focus:ring-green-400"
          : "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 focus:ring-red-400",
      ].join(" ")}
    >
      {loading ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <span className={[
          "w-1.5 h-1.5 rounded-full flex-shrink-0",
          isActive ? "bg-green-500" : "bg-red-400",
        ].join(" ")} />
      )}
      {isActive ? "Active" : "Inactive"}
    </button>
  );
}

// ─── Main table ───────────────────────────────────────────────────────────────
export default function StoreAdminsTable() {
  const router = useRouter();
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');
      if (!token) { setError('Not authenticated'); return; }

      const res = await fetch('/api/admin/store-admins', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || 'Failed to load admins');
        return;
      }

      setAdmins(Array.isArray(data) ? data : []);
    } catch {
      setError('Could not reach the server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAdmins(); }, []);

  /** Called by AdminStatusToggle — flips is_active in local state by user id */
  const handleStatusToggled = (id: number, newStatus: boolean) => {
    setAdmins((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, is_active: newStatus, status: newStatus ? 'active' : 'inactive' }
          : a
      )
    );
  };

  const deleteAdmin = (id: number) => {
    if (confirm('Remove this store admin permanently?')) {
      setAdmins((prev) => prev.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center flex-wrap gap-2">
        <h3 className="text-md font-semibold text-[#1A4D8C]">Store Admins</h3>
        <button
          className="bg-[#1A4D8C] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-opacity-90 transition shadow-sm"
          onClick={() => setIsAddModalOpen(true)}
        >
          + Add Admin
        </button>
      </div>

      {/* Error banner */}
      {error && !loading && (
        <div className="px-5 py-3 text-sm text-red-600 bg-red-50 border-b border-red-100">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-[#334155]">
            <tr>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Name</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Email</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Store</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Created</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {/* Loading skeletons */}
            {loading && [0, 1, 2].map((i) => <SkeletonRow key={i} />)}

            {/* Empty state */}
            {!loading && !error && admins.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-gray-400">
                  No store admins found
                </td>
              </tr>
            )}

            {/* Data rows */}
            {!loading && admins.map((admin) => (
              <tr
                key={admin.id}
                className="hover:bg-[#EBF2FC]/30 transition cursor-pointer"
                onClick={() => router.push(`/admin/admins/${admin.id}`)}
              >
                {/* Name + avatar initial */}
                <td className="px-5 py-3 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EBF2FC] flex items-center justify-center text-[#1A4D8C] text-xs font-bold flex-shrink-0">
                      {admin.name ? admin.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <p className="font-medium text-[#334155] leading-tight">{admin.name ?? '—'}</p>
                      <p className="text-xs text-gray-400 leading-tight capitalize">{admin.role.replace('_', ' ').toLowerCase()}</p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-3 whitespace-nowrap text-gray-600">{admin.email}</td>

                <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                  {admin.store !== '—' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#EBF2FC] text-[#1A4D8C] rounded-md text-xs font-medium">
                      {admin.store}
                    </span>
                  ) : (
                    <span className="text-gray-300 italic text-xs">No store</span>
                  )}
                </td>

                {/* ── Status toggle — stopPropagation so toggle doesn't trigger row nav ── */}
                <td className="px-5 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <AdminStatusToggle
                    userId={admin.id}
                    isActive={admin.is_active}
                    onToggled={handleStatusToggled}
                  />
                </td>

                <td className="px-5 py-3 whitespace-nowrap text-gray-500 text-xs">
                  {admin.grantedAt}
                </td>

                <td className="px-5 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/admin/admins/${admin.id}`)}
                      className="p-1 rounded-md hover:bg-[#EBF2FC] transition"
                      title="View owner details"
                    >
                      <Eye className="h-4 w-4 text-[#1A4D8C]" />
                    </button>
                    <button className="p-1 rounded-md hover:bg-gray-100 transition" title="Send email">
                      <Mail className="h-4 w-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => deleteAdmin(admin.id)}
                      className="p-1 rounded-md hover:bg-gray-100 transition"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4 text-[#FF6B6B]" />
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
        onAdminAdded={fetchAdmins}
      />
    </div>
  );
}
