'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Package, CheckCircle, XCircle, Store, DollarSign, Hash, FileText, Calendar } from 'lucide-react';
import { useEmployeeStore } from '@/context/EmployeeStoreContext';

interface ProductDetail {
  id: number;
  name: string;
  description: string | null;
  price: string;
  stock: number;
  image: string | null;
  created_at: string;
  store: { id: number; name: string; ville: string | null };
}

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

export default function EmployeeProductDetailPage() {
  const params       = useParams();
  const router       = useRouter();
  const searchParams = useSearchParams();

  const productId = Array.isArray(params.id) ? params.id[0] : params.id;

  // storeId comes from the URL (?storeId=X) set by the products list page.
  // Fall back to the context's selectedStore so direct navigation also works.
  const { selectedStore } = useEmployeeStore();
  const storeIdFromUrl = searchParams.get('storeId');
  const storeId = storeIdFromUrl ?? (selectedStore ? String(selectedStore.storeId) : null);

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;

    // Show a clear message when no store is resolved yet instead of a cryptic 400
    if (!storeId) {
      setLoading(false);
      setError('No store selected. Please go back and select a store first.');
      return;
    }

    setLoading(true);
    setError(null);
    const token = localStorage.getItem('token');
    fetch(`/api/employee/products/${productId}?storeId=${storeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => {
        if (!d.success) throw new Error(d.message || 'Product not found');
        setProduct(d.data);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [productId, storeId]);

  const inStock = product ? product.stock > 0 : false;

  return (
    <div className="p-6 space-y-6">

      {/* Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push('/employee/products')}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#1A4D8C] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </button>
        <span className="text-gray-300">/</span>
        <span className="text-sm font-semibold text-[#1A4D8C]">
          {loading ? 'Loading…' : (product?.name ?? 'Product')}
        </span>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
          <div className="bg-gray-200 rounded-xl aspect-square max-h-72" />
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="h-6 bg-gray-200 rounded w-2/3" />
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        </div>
      )}

      {/* Content */}
      {!loading && product && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Left — image */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex items-center justify-center p-6 aspect-square max-h-80">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-gray-300">
                <Package className="h-16 w-16" />
                <span className="text-sm">No image</span>
              </div>
            )}
          </div>

          {/* Right — details */}
          <div className="space-y-4">

            {/* Title + status */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h1 className="text-2xl font-bold text-[#1A4D8C]">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {inStock ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    <CheckCircle className="h-3 w-3" /> In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-semibold">
                    <XCircle className="h-3 w-3" /> Out of Stock
                  </span>
                )}
              </div>
            </div>

            {/* Info card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100">
                <h2 className="text-sm font-bold text-[#1A4D8C]">Product Details</h2>
              </div>
              <div className="divide-y divide-gray-50">
                <InfoRow icon={<DollarSign className="h-4 w-4" />} label="Price">
                  <span className="text-base font-bold text-[#1A4D8C]">
                    {parseFloat(product.price).toFixed(2)} TND
                  </span>
                </InfoRow>
                <InfoRow icon={<Hash className="h-4 w-4" />} label="Stock quantity">
                  <span className={inStock ? 'text-green-700 font-semibold' : 'text-red-600 font-semibold'}>
                    {product.stock} unit{product.stock !== 1 ? 's' : ''}
                  </span>
                </InfoRow>
                {product.description && (
                  <InfoRow icon={<FileText className="h-4 w-4" />} label="Description">
                    {product.description}
                  </InfoRow>
                )}
                <InfoRow icon={<Store className="h-4 w-4" />} label="Store">
                  {product.store.name}
                  {product.store.ville && <span className="text-gray-400"> · {product.store.ville}</span>}
                </InfoRow>
                <InfoRow icon={<Calendar className="h-4 w-4" />} label="Added on">
                  {new Date(product.created_at).toLocaleDateString('fr-TN', {
                    year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </InfoRow>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
