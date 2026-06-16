'use client';
import { useEffect, useState } from 'react';
import { Package, CheckCircle, XCircle, Store } from 'lucide-react';

interface DashboardData {
  employee: { id: number; name: string; position: string | null };
  store: { id: number; name: string; ville: string | null };
  stats: { totalProducts: number; inStock: number; outOfStock: number };
}

function StatCard({
  icon, label, value, color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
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
  const [data,    setData]    = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/employee/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => {
        if (!d.success) throw new Error(d.message || 'Failed to load dashboard');
        setData(d.data);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6 space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-[#1A4D8C]">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          {loading ? 'Loading…' : data ? `Welcome, ${data.employee.name}` : ''}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {/* Store badge */}
      {!loading && data && (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm px-5 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#EBF2FC] flex items-center justify-center flex-shrink-0">
            <Store className="h-5 w-5 text-[#1A4D8C]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1A4D8C]">{data.store.name}</p>
            <p className="text-xs text-gray-400">{data.store.ville ?? 'Your store'}</p>
          </div>
          {data.employee.position && (
            <span className="ml-auto text-xs bg-[#EBF2FC] text-[#1A4D8C] px-3 py-1 rounded-full font-semibold">
              {data.employee.position}
            </span>
          )}
        </div>
      )}

      {/* KPI cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse space-y-3">
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-7 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : data && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={<Package className="h-5 w-5" />}      label="Total Products"    value={data.stats.totalProducts} color="blue"  />
          <StatCard icon={<CheckCircle className="h-5 w-5" />}  label="In Stock"           value={data.stats.inStock}       color="green" />
          <StatCard icon={<XCircle className="h-5 w-5" />}      label="Out of Stock"       value={data.stats.outOfStock}    color="red"   />
        </div>
      )}
    </div>
  );
}
