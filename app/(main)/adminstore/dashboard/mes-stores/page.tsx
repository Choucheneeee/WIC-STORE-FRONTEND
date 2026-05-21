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
    <>
      <style>{`
        /* ── Fonts ── */
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        /* ── Vars ── */
        :root {
          --blue:       #1A4D8C;
          --blue-mid:   #2563b0;
          --blue-light: #e8f0fb;
          --blue-pale:  #f0f5ff;
          --green:      #16a34a;
          --green-bg:   #dcfce7;
          --red:        #dc2626;
          --red-bg:     #fee2e2;
          --gray-50:    #f8fafc;
          --gray-100:   #f1f5f9;
          --gray-200:   #e2e8f0;
          --gray-400:   #94a3b8;
          --gray-500:   #64748b;
          --gray-700:   #334155;
          --gray-900:   #0f172a;
          --shadow-sm:  0 1px 3px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04);
          --shadow-md:  0 4px 16px rgba(26,77,140,.10), 0 1px 4px rgba(0,0,0,.06);
          --shadow-lg:  0 8px 30px rgba(26,77,140,.15), 0 2px 8px rgba(0,0,0,.08);
          --radius:     16px;
          --transition: .22s cubic-bezier(.4,0,.2,1);
        }

        /* ── Reset scoped ── */
        .mes-stores-root * { box-sizing: border-box; margin: 0; padding: 0; }
        .mes-stores-root { font-family: 'DM Sans', sans-serif; color: var(--gray-900); }

        /* ── Page wrapper ── */
        .mes-stores-root {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem 1.5rem 4rem;
        }

        /* ── Page header ── */
        .page-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 2rem;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeDown .45s ease both;
        }
        .page-title {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(1.7rem, 4vw, 2.3rem);
          color: var(--blue);
          display: flex;
          align-items: center;
          gap: .6rem;
          line-height: 1.15;
        }
        .title-icon {
          background: var(--blue-light);
          border-radius: 12px;
          padding: .45rem;
          color: var(--blue);
          width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .stats-row {
          display: flex; gap: .75rem; flex-wrap: wrap;
        }
        .stat-chip {
          font-size: .8rem; font-weight: 600; letter-spacing: .03em;
          padding: .35rem .9rem; border-radius: 999px;
          border: 1.5px solid;
        }
        .chip-total  { background: var(--blue-pale); color: var(--blue); border-color: #c7d9f5; }
        .chip-active { background: var(--green-bg);  color: var(--green); border-color: #bbf7d0; }

        /* ── Toolbar ── */
        .toolbar {
          display: flex; gap: .75rem; flex-wrap: wrap;
          margin-bottom: 2rem;
          animation: fadeDown .45s .1s ease both;
        }
        .search-wrap {
          flex: 1; min-width: 200px;
          position: relative;
        }
        .search-icon {
          position: absolute; left: .875rem; top: 50%; transform: translateY(-50%);
          color: var(--gray-400); width: 16px; height: 16px; pointer-events: none;
        }
        .search-input {
          width: 100%; padding: .65rem 1rem .65rem 2.5rem;
          border: 1.5px solid var(--gray-200); border-radius: 12px;
          font-family: 'DM Sans', sans-serif; font-size: .9rem;
          background: white; color: var(--gray-900);
          outline: none; transition: border-color var(--transition), box-shadow var(--transition);
        }
        .search-input:focus {
          border-color: var(--blue);
          box-shadow: 0 0 0 3px rgba(26,77,140,.12);
        }
        .filter-group {
          display: flex; gap: .4rem;
          background: var(--gray-100); border-radius: 12px; padding: .3rem;
        }
        .filter-btn {
          padding: .45rem 1rem; border: none; border-radius: 9px; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: .85rem; font-weight: 500;
          background: transparent; color: var(--gray-500);
          transition: all var(--transition);
          display: flex; align-items: center; gap: .35rem;
        }
        .filter-btn.active-filter {
          background: white; color: var(--blue);
          box-shadow: var(--shadow-sm); font-weight: 600;
        }

        /* ── Grid ── */
        .stores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.25rem;
        }

        /* ── Store Card ── */
        .store-card {
          background: white;
          border-radius: var(--radius);
          border: 1.5px solid var(--gray-200);
          overflow: hidden;
          padding: 1.4rem;
          display: flex; flex-direction: column; gap: .85rem;
          position: relative;
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
          animation: fadeUp .45s ease both;
        }
        .store-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: #c7d9f5;
        }

        .card-accent {
          position: absolute; top: 0; left: 0; right: 0; height: 4px;
        }
        .accent-active   { background: linear-gradient(90deg, #16a34a, #4ade80); }
        .accent-inactive { background: linear-gradient(90deg, #dc2626, #f87171); }

        .card-header {
          display: flex; justify-content: space-between; align-items: center;
        }
        .store-icon-wrap {
          width: 40px; height: 40px; border-radius: 10px;
          background: var(--blue-light); color: var(--blue);
          display: flex; align-items: center; justify-content: center;
        }
        .store-icon { width: 20px; height: 20px; }

        .status-badge {
          display: inline-flex; align-items: center; gap: .3rem;
          padding: .3rem .75rem; border-radius: 999px;
          font-size: .78rem; font-weight: 600; letter-spacing: .02em;
        }
        .badge-active   { background: var(--green-bg); color: var(--green); }
        .badge-inactive { background: var(--red-bg);   color: var(--red); }
        .badge-icon { width: 13px; height: 13px; }

        .store-name {
          font-family: 'DM Serif Display', serif;
          font-size: 1.2rem; color: var(--gray-900); line-height: 1.25;
        }

        .category-pill {
          display: inline-flex; align-items: center; gap: .35rem;
          background: var(--blue-pale); color: var(--blue);
          border-radius: 8px; padding: .3rem .75rem;
          font-size: .8rem; font-weight: 500;
          border: 1px solid #d6e6ff;
          width: fit-content;
        }
        .pill-icon { width: 13px; height: 13px; }

        .store-desc {
          font-size: .875rem; color: var(--gray-500); line-height: 1.55;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .meta-list {
          display: flex; flex-direction: column; gap: .45rem;
          padding-top: .5rem; border-top: 1px solid var(--gray-100);
        }
        .meta-item {
          display: flex; align-items: center; gap: .5rem;
          font-size: .85rem; color: var(--gray-500);
        }
        .meta-icon { width: 14px; height: 14px; color: var(--gray-400); flex-shrink: 0; }

        .manage-btn {
          margin-top: auto;
          display: flex; align-items: center; justify-content: center; gap: .4rem;
          padding: .65rem 1.25rem;
          background: var(--blue); color: white;
          border: none; border-radius: 10px; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: .875rem; font-weight: 600;
          letter-spacing: .01em;
          transition: background var(--transition), box-shadow var(--transition), transform var(--transition);
        }
        .manage-btn:hover {
          background: #0e3a6b;
          box-shadow: 0 4px 12px rgba(26,77,140,.35);
          transform: translateY(-1px);
        }
        .manage-btn:active { transform: translateY(0); }
        .btn-arrow { width: 15px; height: 15px; transition: transform var(--transition); }
        .manage-btn:hover .btn-arrow { transform: translateX(3px); }

        /* ── Empty / Error states ── */
        .state-card {
          grid-column: 1 / -1;
          border-radius: var(--radius); padding: 3rem 2rem;
          display: flex; flex-direction: column; align-items: center; gap: 1rem;
          text-align: center; animation: fadeUp .4s ease both;
        }
        .state-icon { width: 48px; height: 48px; opacity: .35; }
        .state-title { font-family: 'DM Serif Display', serif; font-size: 1.3rem; }
        .state-msg   { font-size: .9rem; max-width: 340px; line-height: 1.6; }
        .state-error { background: #fff5f5; border: 1.5px solid #fecaca; color: var(--red); }
        .state-empty { background: var(--blue-pale); border: 1.5px dashed #c7d9f5; color: var(--blue); }

        /* ── Skeleton ── */
        .skeleton-card { pointer-events: none; gap: .8rem; }
        .sk {
          border-radius: 8px; background: linear-gradient(90deg, var(--gray-100) 25%, var(--gray-200) 50%, var(--gray-100) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        .sk-title  { height: 22px; width: 65%; }
        .sk-badge  { height: 22px; width: 80px; border-radius: 999px; }
        .sk-line   { height: 14px; width: 90%; }
        .sk-line.short { width: 55%; }
        .sk-btn    { height: 38px; width: 100%; margin-top: .25rem; border-radius: 10px; }

        /* ── Animations ── */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          from { background-position: 200% 0; }
          to   { background-position: -200% 0; }
        }
      `}</style>
      <div className="mes-stores-root">
        <div className="page-header">
          <h1 className="page-title">
            <span className="title-icon"><Store size={22} /></span>
            Mes Boutiques
          </h1>
          {!loading && !error && (
            <div className="stats-row">
              <span className="stat-chip chip-total">{stores.length} boutique{stores.length !== 1 ? 's' : ''}</span>
              <span className="stat-chip chip-active">{activeCount} active{activeCount !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>

        {!loading && !error && stores.length > 0 && (
          <div className="toolbar">
            <div className="search-wrap">
              <Search className="search-icon" />
              <input
                className="search-input"
                placeholder="Rechercher par nom, ville, catégorie…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <button className={`filter-btn ${filter === 'all' ? 'active-filter' : ''}`} onClick={() => setFilter('all')}>
                <SlidersHorizontal size={13} /> Tout
              </button>
              <button className={`filter-btn ${filter === 'active' ? 'active-filter' : ''}`} onClick={() => setFilter('active')}>
                <CheckCircle size={13} /> Actifs
              </button>
              <button className={`filter-btn ${filter === 'inactive' ? 'active-filter' : ''}`} onClick={() => setFilter('inactive')}>
                <XCircle size={13} /> Inactifs
              </button>
            </div>
          </div>
        )}

        <div className="stores-grid">
          {loading && [0,1,2,3].map(i => <SkeletonCard key={i} />)}
          {!loading && error && (
            <div className="state-card state-error">
              <XCircle className="state-icon" />
              <p className="state-title">Une erreur est survenue</p>
              <p className="state-msg">{error}</p>
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="state-card state-empty">
              <Store className="state-icon" />
              <p className="state-title">{stores.length === 0 ? 'Aucune boutique trouvée' : 'Aucun résultat'}</p>
              <p className="state-msg">
                {stores.length === 0
                  ? "Vous n'avez pas encore de boutique associée à votre compte."
                  : 'Essayez d’affiner votre recherche ou de changer le filtre.'}
              </p>
            </div>
          )}
          {!loading && !error && filtered.map((store, i) => (
            <StoreCard key={store.id} store={store} index={i} onManage={handleManage} />
          ))}
        </div>
      </div>
    </>
  );
}