"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Store,
  MapPin,
  Phone,
  Globe,
  Calendar,
  Mail,
  Package,
  Users,
  Tag,
  CheckCircle,
  XCircle,
  Eye,
  Loader2,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import EmployeeModal, { type EmployeeModalData } from "@/components/AdminWic/EmployeeModal";
import ProductModal,  { type ProductModalData  } from "@/components/AdminWic/ProductModal";

// ─── Types ────────────────────────────────────────────────────────────────────
interface StoreDetail {
  id: number;
  name: string;
  description: string | null;
  address: string | null;
  phone: string | null;
  ville: string | null;
  subdomain: string | null;
  is_active: boolean;
  created_at: string;
  categorie: { id: number; nom: string } | null;
  owner: { id: number; name: string; email: string; phone: string };
  employees: EmployeeModalData[];
  products: ProductModalData[];
}

// ─── Skeleton helpers ─────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-1/3" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
    </div>
  );
}

function SkeletonRow({ cols = 5 }: { cols?: number }) {
  return (
    <tr className="animate-pulse">
      {[...Array(cols)].map((_, i) => (
        <td key={i} className="px-5 py-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function AdminStoreDetailPage() {
  const params   = useParams();
  const router   = useRouter();
  const id       = Array.isArray(params.id) ? params.id[0] : params.id;

  const [store,   setStore]   = useState<StoreDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);  // status toggle in-flight

  // ── Modal state ──────────────────────────────────────────────────────────────
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeModalData | null>(null);
  const [selectedProduct,  setSelectedProduct]  = useState<ProductModalData  | null>(null);

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem("token");
    fetch(`/api/admin/stores/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => {
        if (!d.success) throw new Error(d.message || "Failed to load store");
        setStore(d.data);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  // ── Toggle store active / inactive ───────────────────────────────────────────
  const handleToggleStatus = async () => {
    if (!store || toggling) return;

    const nextStatus = !store.is_active;
    const label = nextStatus ? "activate" : "deactivate";
    if (!confirm(`Are you sure you want to ${label} this store?`)) return;

    // Optimistic update
    setStore((prev) => prev ? { ...prev, is_active: nextStatus } : prev);
    setToggling(true);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/admin/stores/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ is_active: nextStatus }),
      });

      if (!res.ok) {
        // Revert on failure
        setStore((prev) => prev ? { ...prev, is_active: !nextStatus } : prev);
      }
    } catch {
      // Revert on network error
      setStore((prev) => prev ? { ...prev, is_active: !nextStatus } : prev);
    } finally {
      setToggling(false);
    }
  };

  return (
    <>
      <div className="space-y-6">

        {/* ── Breadcrumb / back nav ── */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/dashboard?tab=stores")}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#1A4D8C] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Stores
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-semibold text-[#1A4D8C]">
            {loading ? "Loading…" : (store?.name ?? "Store")}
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
              <div className="w-14 h-14 rounded-xl bg-gray-200" />
              <div className="space-y-2 flex-1">
                <div className="h-5 bg-gray-200 rounded w-1/3" />
                <div className="h-3 bg-gray-200 rounded w-1/4" />
              </div>
            </div>
          </div>
        ) : store && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#EBF2FC] flex items-center justify-center flex-shrink-0">
                  <Store className="h-7 w-7 text-[#1A4D8C]" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-[#1A4D8C]">{store.name}</h1>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      store.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {store.is_active ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {store.is_active ? "Active" : "Inactive"}
                    </span>
                    {store.categorie && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EBF2FC] text-[#1A4D8C]">
                        <Tag className="h-3 w-3" />
                        {store.categorie.nom}
                      </span>
                    )}
                    <span className="text-xs text-gray-400">ID #{store.id}</span>
                  </div>
                </div>
              </div>

              {/* ── Right: toggle button + visit link ── */}
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={handleToggleStatus}
                  disabled={toggling}
                  className={[
                    "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold",
                    "border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2",
                    toggling ? "opacity-60 cursor-wait" : "cursor-pointer",
                    store.is_active
                      ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100 focus:ring-red-400"
                      : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 focus:ring-green-400",
                  ].join(" ")}
                >
                  {toggling ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : store.is_active ? (
                    <ToggleLeft className="h-4 w-4" />
                  ) : (
                    <ToggleRight className="h-4 w-4" />
                  )}
                  {toggling
                    ? "Updating…"
                    : store.is_active
                    ? "Deactivate Store"
                    : "Activate Store"}
                </button>

                {store.subdomain && (
                  <a
                    href={`https://${store.subdomain}.wic-mobile.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#EBF2FC] text-[#1A4D8C] rounded-lg text-sm font-semibold hover:bg-[#1A4D8C] hover:text-white transition"
                  >
                    <Globe className="h-4 w-4" />
                    Visit Store ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── KPI Stats row ── */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 animate-pulse space-y-2">
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-6 bg-gray-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : store && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard icon={<Package className="h-5 w-5" />}      label="Total Products"    value={store.products.length}                                color="blue"   />
            <KpiCard icon={<Users className="h-5 w-5" />}        label="Total Employees"   value={store.employees.length}                               color="indigo" />
            <KpiCard icon={<CheckCircle className="h-5 w-5" />}  label="Active Employees"  value={store.employees.filter(e => e.is_active).length}      color="green"  />
            <KpiCard icon={<Package className="h-5 w-5" />}      label="In-Stock Products" value={store.products.filter(p => p.stock > 0).length}       color="orange" />
          </div>
        )}

        {/* ── Two column: overview + owner ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Store Overview */}
          {loading ? <SkeletonCard /> : store && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100">
                <h2 className="text-sm font-bold text-[#1A4D8C]">Store Overview</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {store.description && (
                  <div className="px-5 py-3">
                    <p className="text-xs text-gray-400 font-medium mb-1">Description</p>
                    <p className="text-sm text-[#334155]">{store.description}</p>
                  </div>
                )}
                <InfoRow icon={<MapPin className="h-4 w-4 text-[#1A4D8C]" />} label="Location">
                  {[store.address, store.ville].filter(Boolean).join(", ") || "—"}
                </InfoRow>
                <InfoRow icon={<Phone className="h-4 w-4 text-[#1A4D8C]" />} label="Phone">
                  {store.phone || "—"}
                </InfoRow>
                <InfoRow icon={<Globe className="h-4 w-4 text-[#1A4D8C]" />} label="Subdomain">
                  {store.subdomain ? (
                    <a href={`https://${store.subdomain}.wic-mobile.com`} target="_blank" rel="noopener noreferrer" className="text-[#1A4D8C] hover:underline">
                      {store.subdomain}.wic-mobile.com ↗
                    </a>
                  ) : (
                    <span className="text-gray-400 italic">Not set</span>
                  )}
                </InfoRow>
                <InfoRow icon={<Calendar className="h-4 w-4 text-[#1A4D8C]" />} label="Created">
                  {new Date(store.created_at).toLocaleDateString("fr-TN", { year: "numeric", month: "long", day: "numeric" })}
                </InfoRow>
              </div>
            </div>
          )}

          {/* Owner */}
          {loading ? <SkeletonCard /> : store && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100">
                <h2 className="text-sm font-bold text-[#1A4D8C]">Owner</h2>
              </div>
              <div className="p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#EBF2FC] flex items-center justify-center flex-shrink-0 text-[#1A4D8C] font-bold text-lg">
                  {store.owner.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-sm font-bold text-[#334155]">{store.owner.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Store Administrator</p>
                  </div>
                  <div className="divide-y divide-gray-50 bg-gray-50 rounded-xl">
                    <InfoRow icon={<Mail className="h-4 w-4 text-[#1A4D8C]" />} label="Email">{store.owner.email}</InfoRow>
                    <InfoRow icon={<Phone className="h-4 w-4 text-[#1A4D8C]" />} label="Phone">{store.owner.phone || "—"}</InfoRow>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Employees table ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1A4D8C]">Employees</h2>
            {store && (
              <span className="text-xs bg-[#EBF2FC] text-[#1A4D8C] px-2 py-0.5 rounded-full font-semibold">
                {store.employees.length}
              </span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-[#334155]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Position</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Phone</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading && [0, 1, 2].map((i) => <SkeletonRow key={i} cols={5} />)}
                {!loading && store && store.employees.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-400">
                      No employees found
                    </td>
                  </tr>
                )}
                {!loading && store && store.employees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => setSelectedEmployee({ ...emp, storeName: store.name })}
                  >
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#EBF2FC] flex items-center justify-center text-[#1A4D8C] text-xs font-bold flex-shrink-0">
                          {emp.prenom.charAt(0)}{emp.nom.charAt(0)}
                        </div>
                        <span className="font-medium text-[#334155]">{emp.prenom} {emp.nom}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                      {emp.position ?? <span className="italic text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                      {emp.phone ?? <span className="italic text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                        emp.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {emp.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedEmployee({ ...emp, storeName: store.name })}
                        className="p-1 rounded-md hover:bg-[#EBF2FC] transition"
                        title="View employee"
                      >
                        <Eye className="h-4 w-4 text-[#1A4D8C]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Products table ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1A4D8C]">Products</h2>
            {store && (
              <span className="text-xs bg-[#EBF2FC] text-[#1A4D8C] px-2 py-0.5 rounded-full font-semibold">
                {store.products.length}
              </span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-[#334155]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Product</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Price</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Stock</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading && [0, 1, 2, 3].map((i) => <SkeletonRow key={i} cols={5} />)}
                {!loading && store && store.products.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-400">
                      No products found
                    </td>
                  </tr>
                )}
                {!loading && store && store.products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="h-4 w-4 text-gray-300" />
                          )}
                        </div>
                        <span className="font-medium text-[#334155]">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap font-semibold text-[#1A4D8C]">
                      {parseFloat(product.price).toFixed(2)} TND
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-500">
                      {product.stock}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                        product.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="p-1 rounded-md hover:bg-[#EBF2FC] transition"
                        title="View product"
                      >
                        <Eye className="h-4 w-4 text-[#1A4D8C]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* ── Modals (rendered outside the scroll container) ── */}
      <EmployeeModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}

// ─── Reusable sub-components ──────────────────────────────────────────────────
function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 px-5 py-3">
      <span className="mt-0.5 flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
        <p className="text-sm text-[#334155] font-medium">{children}</p>
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: "blue" | "indigo" | "green" | "orange" }) {
  const colors = {
    blue:   { bg: "bg-[#EBF2FC]",  text: "text-[#1A4D8C]",  icon: "bg-[#1A4D8C]/10" },
    indigo: { bg: "bg-indigo-50",  text: "text-indigo-700",  icon: "bg-indigo-100"   },
    green:  { bg: "bg-green-50",   text: "text-green-700",   icon: "bg-green-100"    },
    orange: { bg: "bg-orange-50",  text: "text-orange-700",  icon: "bg-orange-100"   },
  };
  const c = colors[color];
  return (
    <div className={`${c.bg} rounded-xl p-4 flex items-center gap-3`}>
      <div className={`${c.icon} p-2 rounded-lg ${c.text}`}>{icon}</div>
      <div>
        <p className={`text-2xl font-bold ${c.text} leading-none`}>{value}</p>
        <p className={`text-xs ${c.text} opacity-70 mt-1`}>{label}</p>
      </div>
    </div>
  );
}
