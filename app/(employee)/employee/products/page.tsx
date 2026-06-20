'use client';
import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Package, Search, CheckCircle, XCircle, Eye, Plus, Store, ChevronDown, Trash2 } from 'lucide-react';
import EmployeeAddProductModal from '@/components/employee/EmployeeAddProductModal';
import { useEmployeeStore } from '@/context/EmployeeStoreContext';

interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string;
  stock: number;
  image: string | null;
}

type Filter = 'all' | 'in_stock' | 'out_of_stock';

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

export default function EmployeeProductsPage() {
  const router = useRouter();
  const { availableStores, selectedStore, loadingStores, selectStore } = useEmployeeStore();

  const [products,     setProducts]     = useState<Product[]>([]);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState<string | null>(null);
  const [search,       setSearch]       = useState('');
  const [filter,       setFilter]       = useState<Filter>('all');
  const [showModal,    setShowModal]    = useState(false);
  const [successToast, setSuccessToast] = useState(false);

  // Fetch products whenever the selected store changes
  useEffect(() => {
    if (loadingStores) return;            // wait for context to load
    if (!selectedStore) {
      setProducts([]);
      return;
    }

    setLoading(true);
    setError(null);
    const token = localStorage.getItem('token');
    fetch(`/api/employee/products?storeId=${selectedStore.storeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => {
        if (!d.success) throw new Error(d.message || 'Failed to load products');
        setProducts(Array.isArray(d.data) ? d.data : []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [selectedStore, loadingStores]);

  const refreshProducts = () => {
    if (!selectedStore) return;
    setLoading(true);
    setError(null);
    const token = localStorage.getItem('token');
    fetch(`/api/employee/products?storeId=${selectedStore.storeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => {
        if (!d.success) throw new Error(d.message || 'Failed to load products');
        setProducts(Array.isArray(d.data) ? d.data : []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  const handleProductAdded = () => {
    refreshProducts();
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
  };

  const handleDelete = async (productId: number) => {
    if (!selectedStore) return;
    if (!confirm('Move this product to trash?')) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `/api/employee/products/${productId}?storeId=${selectedStore.storeId}`,
        { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete product');
      refreshProducts();
    } catch (err: any) {
      console.error('Delete product error:', err);
      alert(err.message || 'Could not delete product');
    }
  };

  const filtered = useMemo(() => {
    let list = products;
    if (filter === 'in_stock')     list = list.filter(p => p.stock > 0);
    if (filter === 'out_of_stock') list = list.filter(p => p.stock === 0);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [products, filter, search]);

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all',          label: 'All' },
    { key: 'in_stock',     label: 'In Stock' },
    { key: 'out_of_stock', label: 'Out of Stock' },
  ];

  const showNoPicker = !loadingStores && !selectedStore && availableStores.length === 0;
  const showPicker   = !loadingStores && !selectedStore && availableStores.length > 0;

  return (
    <div className="p-6 space-y-5">

      {/* Success toast */}
      {successToast && (
        <div className="fixed top-5 right-5 z-50 bg-green-600 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg">
          ✅ Product created successfully!
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1A4D8C]">Products</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {selectedStore ? `${selectedStore.name} — catalogue` : 'Select a store to view products'}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Store switcher — only shown when employee has multiple stores */}
          {!loadingStores && availableStores.length > 1 && (
            <div className="relative">
              <select
                value={selectedStore?.storeId ?? ''}
                onChange={e => selectStore(Number(e.target.value))}
                className="appearance-none pl-4 pr-9 py-2 border border-[#1A4D8C] text-[#1A4D8C] font-semibold text-sm rounded-xl bg-[#EBF2FC] focus:outline-none focus:ring-2 focus:ring-[#1A4D8C] cursor-pointer"
              >
                {!selectedStore && <option value="">— Choose store —</option>}
                {availableStores.map(s => (
                  <option key={s.storeId} value={s.storeId}>{s.name}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1A4D8C]" />
            </div>
          )}

          <span className="text-xs bg-[#EBF2FC] text-[#1A4D8C] px-3 py-1 rounded-full font-semibold">
            {loading ? '…' : `${filtered.length} products`}
          </span>

          <button
            onClick={() => setShowModal(true)}
            disabled={!selectedStore}
            className="inline-flex items-center gap-2 bg-[#1A4D8C] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#143D70] transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* No store assigned */}
      {showNoPicker && (
        <div className="bg-yellow-50 border border-yellow-100 text-yellow-700 rounded-xl px-5 py-4 text-sm">
          No store assigned to your account yet.
        </div>
      )}

      {/* Store picker (multiple stores, none selected) */}
      {showPicker && (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-bold text-[#334155] mb-4 uppercase tracking-wider">
            Choose a store to view products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {availableStores.map(s => (
              <button
                key={s.storeId}
                onClick={() => selectStore(s.storeId)}
                className="flex items-center gap-3 p-4 border-2 border-gray-100 rounded-xl hover:border-[#1A4D8C] hover:bg-[#EBF2FC]/30 transition text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EBF2FC] flex items-center justify-center flex-shrink-0">
                  <Store className="h-5 w-5 text-[#1A4D8C]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1A4D8C] truncate">{s.name}</p>
                  {s.ville && <p className="text-xs text-gray-400 truncate">{s.ville}</p>}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {/* Search + filters — only shown when a store is selected */}
      {selectedStore && (
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name…"
              className="pl-9 w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
            />
          </div>
          <div className="flex gap-2">
            {FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={[
                  'px-3 py-2 rounded-xl text-xs font-semibold border transition',
                  filter === f.key
                    ? 'bg-[#1A4D8C] text-white border-[#1A4D8C]'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#1A4D8C] hover:text-[#1A4D8C]',
                ].join(' ')}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Table — only shown when a store is selected */}
      {selectedStore && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-[#334155]">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Product</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Price</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Stock</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">View</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading && [0,1,2,3].map(i => <SkeletonRow key={i} />)}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-sm text-gray-400">
                      No products found
                    </td>
                  </tr>
                )}

                {!loading && filtered.map(product => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => router.push(`/employee/products/${product.id}?storeId=${selectedStore.storeId}`)}
                  >
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 flex items-center justify-center">
                          {product.image
                            ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            : <Package className="h-4 w-4 text-gray-300" />}
                        </div>
                        <span className="font-medium text-[#334155]">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap font-semibold text-[#1A4D8C]">
                      {parseFloat(product.price).toFixed(2)} TND
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-600">{product.stock}</td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      {product.stock > 0
                        ? <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium"><CheckCircle className="h-3 w-3" /> In Stock</span>
                        : <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-medium"><XCircle className="h-3 w-3" /> Out of Stock</span>}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => router.push(`/employee/products/${product.id}?storeId=${selectedStore.storeId}`)}
                        className="p-1 rounded-md hover:bg-[#EBF2FC] transition"
                        title="View details"
                      >
                        <Eye className="h-4 w-4 text-[#1A4D8C]" />
                      </button>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1 rounded-md hover:bg-red-50 transition"
                        title="Move to trash"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {selectedStore && (
        <EmployeeAddProductModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onProductAdded={handleProductAdded}
          storeId={selectedStore.storeId}
        />
      )}
    </div>
  );
}
