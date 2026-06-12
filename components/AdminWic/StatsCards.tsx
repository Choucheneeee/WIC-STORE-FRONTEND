"use client";
import { useEffect, useState } from "react";
import { Store, Users, Package, LayoutTemplate } from "lucide-react";

// ─── Shape of the API response data field ─────────────────────────────────────
interface DashboardStats {
  totalStores: number;
  activeStores: number;
  inactiveStores: number;
  totalAdmins: number;
  totalProducts: number;
  totalTemplates: number;
  totalMembers: number;
}

// ─── Static card metadata — no numbers here ───────────────────────────────────
const CARD_CONFIG = [
  {
    key: 'totalStores' as keyof DashboardStats,
    title: 'Total Stores',
    icon: Store,
    color: 'bg-[#1A4D8C]/10 text-[#1A4D8C]',
    subKey: 'activeStores' as keyof DashboardStats,
    subLabel: 'active',
  },
  {
    key: 'totalAdmins' as keyof DashboardStats,
    title: 'Store Admins',
    icon: Users,
    color: 'bg-[#FF6B6B]/10 text-[#FF6B6B]',
    subKey: null,
    subLabel: null,
  },
  {
    key: 'totalProducts' as keyof DashboardStats,
    title: 'Total Products',
    icon: Package,
    color: 'bg-green-100 text-green-600',
    subKey: null,
    subLabel: null,
  },
  {
    key: 'totalTemplates' as keyof DashboardStats,
    title: 'Active Templates',
    icon: LayoutTemplate,
    color: 'bg-purple-100 text-purple-600',
    subKey: null,
    subLabel: null,
  },
] as const;

// ─── Skeleton card shown while loading ────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex justify-between items-start animate-pulse">
      <div className="space-y-3">
        <div className="h-3 w-24 bg-gray-200 rounded" />
        <div className="h-7 w-16 bg-gray-200 rounded" />
        <div className="h-3 w-12 bg-gray-100 rounded-full" />
      </div>
      <div className="p-3 rounded-xl bg-gray-100 h-12 w-12" />
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function StatsCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Not authenticated');
          setLoading(false);
          return;
        }

        const res = await fetch('/api/admin/dashboard/stats', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || data.error || 'Failed to load stats');
          return;
        }

        setStats(data.data);
      } catch {
        setError('Could not reach the server');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Loading skeletons
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CARD_CONFIG.map((c) => <SkeletonCard key={c.key} />)}
      </div>
    );
  }

  // Error state
  if (error || !stats) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-sm text-red-600">
        {error || 'Stats unavailable'}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {CARD_CONFIG.map(({ key, title, icon: Icon, color, subKey, subLabel }) => (
        <div
          key={key}
          className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex justify-between items-start"
        >
          <div>
            <p className="text-sm text-[#334155]/60">{title}</p>
            <p className="text-2xl font-bold text-[#1A4D8C] mt-1">
              {stats[key].toLocaleString()}
            </p>
            {subKey && subLabel && (
              <span className="inline-block text-xs text-green-600 mt-2 bg-green-50 px-2 py-0.5 rounded-full">
                {stats[subKey]} {subLabel}
              </span>
            )}
          </div>
          <div className={`p-3 rounded-xl ${color}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
