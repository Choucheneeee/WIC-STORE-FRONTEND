"use client";
import { useEffect, useState } from "react";
import { Store, Eye, Edit, Trash2 } from "lucide-react";
import CreateStoreModal from "./CreateStoreModal";

// ─── Shape mirrors backend AdminStoreRow ──────────────────────────────────────
interface StoreRow {
  id: number;
  name: string;
  owner: string;
  email: string;
  phone: string | null;
  ville: string | null;
  is_active: boolean;
  product_count: number;
  created_at: string;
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

export default function StoresTable() {
  const [stores, setStores] = useState<StoreRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');
      if (!token) {
        setError('Not authenticated');
        return;
      }

      const res = await fetch('/api/admin/stores', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || 'Failed to load stores');
        return;
      }

      // Backend wraps in { success, data: [...] }
      setStores(Array.isArray(data.data) ? data.data : []);
    } catch {
      setError('Could not reach the server');
    } finally {
      setLoading(false);
    }
  };

  // Load on mount
  useEffect(() => {
    fetchStores();
  }, []);

  const handleDeleteStore = (id: number) => {
    if (confirm('Delete this store permanently? This will also remove all associated products and admins.')) {
      // Optimistic removal — a DELETE API can be wired here in a future sprint
      setStores((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center flex-wrap gap-2">
        <h3 className="text-md font-semibold text-[#1A4D8C]">Stores</h3>
        <button
          className="bg-[#1A4D8C] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-opacity-90 transition shadow-sm"
          onClick={() => setIsCreateModalOpen(true)}
        >
          + Create Store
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
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Store Name</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Owner</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Products</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Created</th>
              <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {/* Loading skeletons */}
            {loading && [0, 1, 2, 3].map((i) => <SkeletonRow key={i} />)}

            {/* Empty state */}
            {!loading && !error && stores.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-gray-400">
                  No stores found
                </td>
              </tr>
            )}

            {/* Real data */}
            {!loading && stores.map((store) => (
              <tr key={store.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-3 whitespace-nowrap font-medium">
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-[#1A4D8C] flex-shrink-0" />
                    <span>{store.name}</span>
                    {store.ville && (
                      <span className="text-xs text-gray-400 font-normal">({store.ville})</span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <div>{store.owner}</div>
                  <div className="text-xs text-gray-400">{store.email}</div>
                </td>
                <td className="px-5 py-3 whitespace-nowrap">{store.product_count}</td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    store.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {store.is_active ? 'active' : 'inactive'}
                  </span>
                </td>
                <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                  {new Date(store.created_at).toLocaleDateString('fr-TN', {
                    year: 'numeric', month: 'short', day: 'numeric',
                  })}
                </td>
                <td className="px-5 py-3 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button className="p-1 rounded-md hover:bg-gray-100" title="View">
                      <Eye className="h-4 w-4 text-gray-600" />
                    </button>
                    <button className="p-1 rounded-md hover:bg-gray-100" title="Edit">
                      <Edit className="h-4 w-4 text-[#1A4D8C]" />
                    </button>
                    <button
                      onClick={() => handleDeleteStore(store.id)}
                      className="p-1 rounded-md hover:bg-gray-100"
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

      <CreateStoreModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onStoreCreated={fetchStores}
      />
    </div>
  );
}
