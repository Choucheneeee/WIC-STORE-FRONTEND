'use client';
import { useEffect, useState } from 'react';
import { Package, CheckCircle, XCircle, Store, ChevronDown, TrendingUp } from 'lucide-react';
import { useEmployeeStore } from '@/context/EmployeeStoreContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface DashboardData {
  employee: { id: number; name: string; position: string | null };
  store:    { id: number; name: string; ville: string | null };
  stats:    { totalProducts: number; inStock: number; outOfStock: number };
}

interface ProductStat {
  date: string;
  productsCreated: number;
}

function StatCard({ icon, label, value, color }: {
  icon: React.ReactNode; label: string; value: number;
  color: 'blue' | 'green' | 'red';
}) {
  const c = {
    blue:  { bg: 'bg-[#EBF2FC]', text: 'text-[#1A4D8C]',  ico: 'bg-[#1A4D8C]/10' },
    green: { bg: 'bg-green-50',  text: 'text-green-700',   ico: 'bg-green-100'    },
    red:   { bg: 'bg-red-50',    text: 'text-red-700',     ico: 'bg-red-100'      },
  }[color];
  return (
    <div className={`${c.bg} rounded-xl p-5 flex items-center gap-4`}>
      <div className={`${c.ico} p-2.5 rounded-lg ${c.text}`}>{icon}</div>
      <div>
        <p className={`text-3xl font-bold ${c.text} leading-none`}>{value}</p>
        <p className={`text-xs ${c.text} opacity-70 mt-1`}>{label}</p>
      </div>
    </div>
  );
}

export default function EmployeeDashboardPage() {
  const { availableStores, selectedStore, loadingStores, selectStore } = useEmployeeStore();

  const [data,    setData]    = useState<DashboardData | null>(null);
  const [productStats, setProductStats] = useState<ProductStat[]>([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!selectedStore) return;
    setLoading(true);
    setError(null);
    setData(null);
    const token = localStorage.getItem('token');

    Promise.all([
      fetch(`/api/employee/dashboard?storeId=${selectedStore.storeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(r => r.json()),
      fetch(`/api/employee/products/stats?storeId=${selectedStore.storeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(r => r.json())
    ])
      .then(([dashboardRes, statsRes]) => {
        if (!dashboardRes.success) throw new Error(dashboardRes.message || 'Failed to load dashboard');
        if (!statsRes.success) throw new Error(statsRes.message || 'Failed to load stats');
        
        setData(dashboardRes.data);
        setProductStats(statsRes.data);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [selectedStore]);

  // ── Store picker (shown when employee has multiple stores and none selected) ─
  const showPicker = !loadingStores && availableStores.length > 1 && !selectedStore;
  const showDropdown = !loadingStores && availableStores.length > 1 && !!selectedStore;

  return (
    <div className="p-6 space-y-6">

      {/* Page title */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A4D8C]">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {loading ? 'Loading…' : data ? `Welcome, ${data.employee.name}` : 'Select a store to continue'}
          </p>
        </div>

        {/* ── Store switcher dropdown (multiple stores, one selected) ── */}
        {showDropdown && (
          <div className="relative">
            <select
              value={selectedStore!.storeId}
              onChange={e => selectStore(Number(e.target.value))}
              className="appearance-none pl-4 pr-10 py-2 border border-[#1A4D8C] text-[#1A4D8C] font-semibold text-sm rounded-xl bg-[#EBF2FC] focus:outline-none focus:ring-2 focus:ring-[#1A4D8C] cursor-pointer"
            >
              {availableStores.map(s => (
                <option key={s.storeId} value={s.storeId}>{s.name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1A4D8C]" />
          </div>
        )}
      </div>

      {/* ── Store picker cards (multiple stores, none selected yet) ── */}
      {showPicker && (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-bold text-[#334155] mb-4 uppercase tracking-wider">
            Choose a store to work in
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {availableStores.map(s => (
              <button
                key={s.storeId}
                onClick={() => selectStore(s.storeId)}
                className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl hover:border-[#1A4D8C] hover:bg-[#EBF2FC]/30 transition text-left group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EBF2FC] flex items-center justify-center flex-shrink-0">
                  <Store className="h-5 w-5 text-[#1A4D8C]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1A4D8C] truncate">{s.name}</p>
                  {s.ville && <p className="text-xs text-gray-400 truncate">{s.ville}</p>}
                  {s.position && <p className="text-xs text-gray-400 truncate">{s.position}</p>}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading stores skeleton */}
      {loadingStores && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0,1,2].map(i => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse space-y-3">
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-7 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {/* ── Dashboard content (only when a store is selected) ── */}
      {selectedStore && (
        <>
          {/* Active store badge */}
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm px-5 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EBF2FC] flex items-center justify-center flex-shrink-0">
              <Store className="h-5 w-5 text-[#1A4D8C]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A4D8C]">{selectedStore.name}</p>
              <p className="text-xs text-gray-400">{selectedStore.ville ?? 'Your store'}</p>
            </div>
            {selectedStore.position && (
              <span className="ml-auto text-xs bg-[#EBF2FC] text-[#1A4D8C] px-3 py-1 rounded-full font-semibold">
                {selectedStore.position}
              </span>
            )}
          </div>

          {/* KPI cards */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[0,1,2].map(i => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-7 bg-gray-200 rounded w-1/3" />
                </div>
              ))}
            </div>
          ) : data && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard icon={<Package className="h-5 w-5" />}     label="Total Products" value={data.stats.totalProducts} color="blue"  />
              <StatCard icon={<CheckCircle className="h-5 w-5" />} label="In Stock"        value={data.stats.inStock}       color="green" />
              <StatCard icon={<XCircle className="h-5 w-5" />}     label="Out of Stock"    value={data.stats.outOfStock}    color="red"   />
            </div>
          )}

          {/* Product creation trend chart */}
          {!loading && (
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-[#1A4D8C]" />
                <h3 className="text-sm font-bold text-[#334155] uppercase tracking-wider">Product Creation Trend</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={productStats} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#94A3B8"
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                      stroke="#94A3B8"
                      tick={{ fontSize: 12 }}
                      allowDecimals={false}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="productsCreated" 
                      stroke="#1A4D8C" 
                      strokeWidth={3}
                      dot={{ fill: '#1A4D8C', r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
