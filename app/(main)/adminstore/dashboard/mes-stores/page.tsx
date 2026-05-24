'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Store,
  Phone,
  MapPin,
  Building2,
  CheckCircle,
  XCircle,
  ChevronRight,
  Search,
  SlidersHorizontal,
} from 'lucide-react';

interface Category {
  id: number;
  nom: string;
  slug: string;
  description: string;
}

interface StoreData {
  id: number;
  name: string;
  is_active: boolean;
  phone: string;
  address: string;
  ville: string;
  description: string;
  latitude: number | null;
  longitude: number | null;
  categorie: Category | null;
}

// Helper to decode JWT and extract user ID
function getUserIdFromToken(): number | null {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const payloadBase64 = token.split('.')[1];
    const decoded = JSON.parse(atob(payloadBase64));
    return decoded.id || null;
  } catch {
    return null;
  }
}

// Skeleton Card
function SkeletonCard() {
  return (
    <div className="store-card skeleton-card">
      <div className="sk sk-title" />
      <div className="sk sk-badge" />
      <div className="sk sk-line" />
      <div className="sk sk-line short" />
      <div className="sk sk-btn" />
    </div>
  );
}

// Store Card
function StoreCard({ store, index, onManage }: { store: StoreData; index: number; onManage: (id: number) => void }) {
  return (
    <div className="store-card" style={{ animationDelay: `${index * 80}ms` }}>
      <div className={`card-accent ${store.is_active ? 'accent-active' : 'accent-inactive'}`} />
      <div className="card-header">
        <div className="store-icon-wrap">
          <Store className="store-icon" />
        </div>
        <span className={`status-badge ${store.is_active ? 'badge-active' : 'badge-inactive'}`}>
          {store.is_active ? (
            <><CheckCircle className="badge-icon" /> Actif</>
          ) : (
            <><XCircle className="badge-icon" /> Inactif</>
          )}
        </span>
      </div>
      <h2 className="store-name">{store.name}</h2>
      {store.categorie && (
        <div className="category-pill">
          <Building2 className="pill-icon" />
          {store.categorie.nom}
        </div>
      )}
      {store.description && <p className="store-desc">{store.description}</p>}
      <div className="meta-list">
        {store.phone && (
          <div className="meta-item">
            <Phone className="meta-icon" />
            <span>{store.phone}</span>
          </div>
        )}
        {(store.address || store.ville) && (
          <div className="meta-item">
            <MapPin className="meta-icon" />
            <span>{store.address}{store.address && store.ville && ', '}{store.ville}</span>
          </div>
        )}
      </div>
      <button className="manage-btn" onClick={() => onManage(store.id)}>
        Gérer la boutique
        <ChevronRight className="btn-arrow" />
      </button>
    </div>
  );
}

// Main Page Component
export default function MesStoresPage() {
  const [stores, setStores] = useState<StoreData[]>([]);
  const [filtered, setFiltered] = useState<StoreData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const router = useRouter();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          // router.push('/login');
          return;
        }

        const response = await fetch(`/api/mystore`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
          localStorage.removeItem('token');
          // router.push('/login');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Erreur lors du chargement des stores');
        }

        const data = await response.json();
        const storesArray = Array.isArray(data) ? data : [data];
        setStores(storesArray);
        setFiltered(storesArray);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, [router]);

  useEffect(() => {
    let result = stores;
    if (filter === 'active') result = result.filter(s => s.is_active);
    if (filter === 'inactive') result = result.filter(s => !s.is_active);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.ville?.toLowerCase().includes(q) ||
        s.categorie?.nom.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, filter, stores]);

  const activeCount = stores.filter(s => s.is_active).length;

  const handleManage = (storeId: number) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      // router.push('/login');
      return;
    }
    router.push(`/adminstore/dashboard/mes-stores/${userId}/${storeId}`);
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] p-6">

    {/* HEADER */}
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

      <div>
        <h1 className="text-4xl font-extrabold text-white flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20">
            <Store className="text-blue-100" size={28} />
          </div>

          Mes Boutiques
        </h1>

        <p className="text-blue-100 mt-3 text-lg">
          Gérez vos boutiques et consultez leurs informations.
        </p>
      </div>

      {!loading && !error && (
        <div className="flex gap-3 flex-wrap">

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white shadow-xl">
            <p className="text-sm text-blue-100">
              Total
            </p>

            <p className="text-2xl font-bold">
              {stores.length}
            </p>
          </div>

          <div className="bg-green-500/20 backdrop-blur-md border border-green-300/20 rounded-2xl px-5 py-3 text-white shadow-xl">
            <p className="text-sm text-green-100">
              Actives
            </p>

            <p className="text-2xl font-bold">
              {activeCount}
            </p>
          </div>

        </div>
      )}
    </div>

    {/* TOOLBAR */}
    {!loading && !error && stores.length > 0 && (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-5 mb-8">

        <div className="flex flex-col lg:flex-row gap-4">

          {/* SEARCH */}
          <div className="relative flex-1">

            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100"
              size={20}
            />

            <input
              type="text"
              placeholder="Rechercher une boutique..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-blue-100 focus:ring-4 focus:ring-blue-300/30 outline-none"
            />
          </div>

          {/* FILTERS */}
          <div className="flex gap-3 flex-wrap">

            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-3 rounded-2xl font-semibold transition ${
                filter === 'all'
                  ? 'bg-white text-[#1D4ED8]'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              Tout
            </button>

            <button
              onClick={() => setFilter('active')}
              className={`px-5 py-3 rounded-2xl font-semibold transition ${
                filter === 'active'
                  ? 'bg-green-400 text-[#0F172A]'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              Actifs
            </button>

            <button
              onClick={() => setFilter('inactive')}
              className={`px-5 py-3 rounded-2xl font-semibold transition ${
                filter === 'inactive'
                  ? 'bg-red-400 text-[#0F172A]'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              Inactifs
            </button>

          </div>
        </div>
      </div>
    )}

    {/* GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      {/* LOADING */}
      {loading &&
        [0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 animate-pulse h-[320px]"
          />
        ))}

      {/* ERROR */}
      {!loading && error && (
        <div className="col-span-full bg-red-500/20 border border-red-300/20 backdrop-blur-xl rounded-3xl p-8 text-center">

          <XCircle className="mx-auto text-red-200 mb-4" size={50} />

          <h2 className="text-2xl font-bold text-white mb-2">
            Une erreur est survenue
          </h2>

          <p className="text-red-100">
            {error}
          </p>
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && filtered.length === 0 && (
        <div className="col-span-full bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-10 text-center">

          <Store className="mx-auto text-blue-100 mb-4" size={50} />

          <h2 className="text-2xl font-bold text-white mb-2">
            {stores.length === 0
              ? 'Aucune boutique trouvée'
              : 'Aucun résultat'}
          </h2>

          <p className="text-blue-100">
            {stores.length === 0
              ? "Vous n'avez pas encore de boutique."
              : "Essayez un autre filtre ou une autre recherche."}
          </p>
        </div>
      )}

      {/* STORES */}
      {!loading &&
        !error &&
        filtered.map((store) => (

          <div
            key={store.id}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 hover:scale-[1.02] transition duration-300"
          >

            {/* STATUS */}
            <div className="flex justify-between items-center mb-5">

              <div className="bg-white/10 p-3 rounded-2xl border border-white/20">
                <Store className="text-blue-100" size={24} />
              </div>

              <div
                className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  store.is_active
                    ? 'bg-green-400/20 text-green-100 border border-green-300/20'
                    : 'bg-red-400/20 text-red-100 border border-red-300/20'
                }`}
              >
                {store.is_active ? 'Actif' : 'Inactif'}
              </div>
            </div>

            {/* NAME */}
            <h2 className="text-2xl font-bold text-white mb-3">
              {store.name}
            </h2>

            {/* CATEGORY */}
            {store.categorie && (
              <div className="inline-flex items-center gap-2 bg-blue-400/20 text-blue-100 border border-blue-300/20 px-4 py-2 rounded-xl mb-4">

                <Building2 size={16} />

                {store.categorie.nom}
              </div>
            )}

            {/* DESC */}
            {store.description && (
              <p className="text-blue-100 mb-5 line-clamp-2">
                {store.description}
              </p>
            )}

            {/* INFOS */}
            <div className="space-y-3 mb-6">

              {store.phone && (
                <div className="flex items-center gap-3 text-blue-100">

                  <Phone size={18} />

                  <span>{store.phone}</span>
                </div>
              )}

              {(store.address || store.ville) && (
                <div className="flex items-center gap-3 text-blue-100">

                  <MapPin size={18} />

                  <span>
                    {store.address}
                    {store.address && store.ville && ', '}
                    {store.ville}
                  </span>
                </div>
              )}
            </div>

            {/* BTN */}
            <button
              onClick={() => handleManage(store.id)}
              className="w-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white py-3 rounded-2xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-blue-500/30 transition duration-300 flex items-center justify-center gap-2"
            >
              Gérer la boutique

              <ChevronRight size={18} />
            </button>

          </div>
        ))}
    </div>
  </div>
);
}