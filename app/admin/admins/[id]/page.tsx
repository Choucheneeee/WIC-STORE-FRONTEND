"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  Store,
  Package,
  Users,
  Loader2,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface StoreEntry {
  id: number;
  name: string;
  address: string | null;
  ville: string | null;
  phone: string | null;
  is_active: boolean;
  created_at: string;
  categorie: string | null;
  employeesCount: number;
  productsCount: number;
}

interface OwnerDetail {
  owner: {
    id: number;
    name: string | null;
    email: string;
    phone: string;
    is_active: boolean;
    created_at: string;
    storeCount: number;
  };
  stores: StoreEntry[];
  stats: {
    totalStores: number;
    activeStores: number;
    totalEmployees: number;
    totalProducts: number;
  };
}

// ─── Skeleton helpers ─────────────────────────────────────────────────────────
function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-3 bg-gray-200 rounded" style={{ width: `${75 - i * 15}%` }} />
      ))}
    </div>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      {[...Array(5)].map((_, i) => (
        <td key={i} className="px-5 py-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  );
}

// ─── KPI card ─────────────────────────────────────────────────────────────────
function KpiCard({
  icon, label, value, color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: "blue" | "green" | "indigo" | "orange";
}) {
  const c = {
    blue:   { bg: "bg-[#EBF2FC]", text: "text-[#1A4D8C]",  ico: "bg-[#1A4D8C]/10" },
    green:  { bg: "bg-green-50",  text: "text-green-700",   ico: "bg-green-100"    },
    indigo: { bg: "bg-indigo-50", text: "text-indigo-700",  ico: "bg-indigo-100"   },
    orange: { bg: "bg-orange-50", text: "text-orange-700",  ico: "bg-orange-100"   },
  }[color];
  return (
    <div className={`${c.bg} rounded-xl p-4 flex items-center gap-3`}>
      <div className={`${c.ico} p-2 rounded-lg ${c.text}`}>{icon}</div>
      <div>
        <p className={`text-2xl font-bold ${c.text} leading-none`}>{value}</p>
        <p className={`text-xs ${c.text} opacity-70 mt-1`}>{label}</p>
      </div>
    </div>
  );
}

// ─── Info row inside a card ───────────────────────────────────────────────────
function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 px-5 py-3">
      <span className="mt-0.5 flex-shrink-0 text-[#1A4D8C]">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
        <p className="text-sm font-medium text-[#334155]">{children}</p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function AdminOwnerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [data,    setData]    = useState<OwnerDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem("token");
    fetch(`/api/admin/users/${id}/details`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (!d.success) throw new Error(d.message || "Failed to load owner details");
        setData(d.data);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  // ── Toggle owner active / inactive ───────────────────────────────────────────
  const handleToggleOwnerStatus = async () => {
    if (!data?.owner || toggling) return;

    const nextStatus = !data.owner.is_active;
    const label = nextStatus ? "activate" : "deactivate";
    if (!confirm(`Are you sure you want to ${label} this store owner?`)) return;

    // Optimistic update
    setData((prev) =>
      prev ? { ...prev, owner: { ...prev.owner, is_active: nextStatus } } : prev
    );
    setToggling(true);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/admin/users/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ is_active: nextStatus }),
      });

      if (!res.ok) {
        // Revert on failure
        setData((prev) =>
          prev ? { ...prev, owner: { ...prev.owner, is_active: !nextStatus } } : prev
        );
      }
    } catch {
      // Revert on network error
      setData((prev) =>
        prev ? { ...prev, owner: { ...prev.owner, is_active: !nextStatus } } : prev
      );
    } finally {
      setToggling(false);
    }
  };

  const owner  = data?.owner;
  const stores = data?.stores ?? [];
  const stats  = data?.stats;

  return (
    <div className="space-y-6">

      {/* ── Breadcrumb ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push("/admin/dashboard?tab=admins")}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#1A4D8C] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Admins
        </button>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-[#1A4D8C]">
          {loading ? "Loading…" : (owner?.name ?? "Owner")}
        </span>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {/* ── Page header ── */}
      {loading ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-pulse">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gray-200 flex-shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-5 bg-gray-200 rounded w-1/3" />
              <div className="h-3 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        </div>
      ) : owner && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            {/* Left: avatar + name + status badge */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#EBF2FC] flex items-center justify-center flex-shrink-0 text-[#1A4D8C] text-2xl font-bold">
                {owner.name ? owner.name.charAt(0).toUpperCase() : "?"}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1A4D8C]">{owner.name ?? "—"}</h1>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  {/* Status badge — updates instantly on toggle */}
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    owner.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {owner.is_active
                      ? <CheckCircle className="h-3 w-3" />
                      : <XCircle className="h-3 w-3" />}
                    {owner.is_active ? "Active" : "Inactive"}
                  </span>
                  <span className="text-xs text-gray-400">Store Owner · ID #{owner.id}</span>
                </div>
              </div>
            </div>

            {/* Right: Activate / Deactivate button */}
            <button
              onClick={handleToggleOwnerStatus}
              disabled={toggling}
              className={[
                "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold",
                "border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2",
                toggling ? "opacity-60 cursor-wait" : "cursor-pointer",
                owner.is_active
                  ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100 focus:ring-red-400"
                  : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 focus:ring-green-400",
              ].join(" ")}
            >
              {toggling ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : owner.is_active ? (
                <ToggleLeft className="h-4 w-4" />
              ) : (
                <ToggleRight className="h-4 w-4" />
              )}
              {toggling
                ? "Updating…"
                : owner.is_active
                ? "Deactivate Owner"
                : "Activate Owner"}
            </button>
          </div>
        </div>
      )}

      {/* ── KPI Stats ── */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 animate-pulse space-y-2">
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-6 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard icon={<Store className="h-5 w-5" />}   label="Total Stores"     value={stats.totalStores}    color="blue"   />
          <KpiCard icon={<CheckCircle className="h-5 w-5" />} label="Active Stores" value={stats.activeStores}  color="green"  />
          <KpiCard icon={<Users className="h-5 w-5" />}   label="Total Employees"  value={stats.totalEmployees} color="indigo" />
          <KpiCard icon={<Package className="h-5 w-5" />} label="Total Products"   value={stats.totalProducts}  color="orange" />
        </div>
      )}

      {/* ── Owner info card ── */}
      {loading ? <SkeletonCard lines={4} /> : owner && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-sm font-bold text-[#1A4D8C]">Owner Information</h2>
          </div>
          <div className="divide-y divide-gray-50">
            <InfoRow icon={<Mail className="h-4 w-4" />}     label="Email">{owner.email}</InfoRow>
            <InfoRow icon={<Phone className="h-4 w-4" />}    label="Phone">{owner.phone || "—"}</InfoRow>
            <InfoRow icon={<Store className="h-4 w-4" />}    label="Stores owned">{owner.storeCount}</InfoRow>
            <InfoRow icon={<Calendar className="h-4 w-4" />} label="Member since">
              {new Date(owner.created_at).toLocaleDateString("fr-TN", {
                year: "numeric", month: "long", day: "numeric",
              })}
            </InfoRow>
          </div>
        </div>
      )}

      
      
      {/* ── Stores summary table ── */}
      {!loading && stores.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-sm font-bold text-[#1A4D8C]">Stores Summary</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-[#334155]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Store Name</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Category</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Employees</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Products</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading && [0, 1, 2].map((i) => <SkeletonRow key={i} />)}
                {stores.map((store) => (
                  <tr
                    key={store.id}
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => router.push(`/admin/stores/${store.id}`)}
                  >
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Store className="h-4 w-4 text-[#1A4D8C] flex-shrink-0" />
                        <span className="font-medium text-[#334155]">{store.name}</span>
                        {store.ville && <span className="text-xs text-gray-400">({store.ville})</span>}
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                      {store.categorie ?? <span className="italic text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#1A4D8C]" />
                        <span className="font-semibold text-[#1A4D8C]">{store.employeesCount}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Package className="h-3.5 w-3.5 text-[#1A4D8C]" />
                        <span className="font-semibold text-[#1A4D8C]">{store.productsCount}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                        store.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {store.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
