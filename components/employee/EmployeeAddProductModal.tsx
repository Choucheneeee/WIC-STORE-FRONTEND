'use client';
import { useState, useRef } from 'react';
import { X, Upload, RefreshCw } from 'lucide-react';

interface EmployeeAddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductAdded: () => void;
  storeId: number;   // required — must match the currently selected store
}

/**
 * Product creation modal for employees.
 * Identical form to AddProductModal but posts to /api/employee/products.
 * storeId is NEVER sent — the backend resolves it from the JWT.
 */
export default function EmployeeAddProductModal({
  isOpen,
  onClose,
  onProductAdded,
  storeId,
}: EmployeeAddProductModalProps) {
  const [name,         setName]         = useState('');
  const [price,        setPrice]        = useState('');
  const [stock,        setStock]        = useState('');
  const [description,  setDescription]  = useState('');
  const [imageFile,    setImageFile]    = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState<string | null>(null);
  const [success,      setSuccess]      = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setStock('');
    setDescription('');
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Not authenticated');

      const formData = new FormData();
      formData.append('name',  name.trim());
      formData.append('price', price);
      formData.append('stock', stock);
      if (description.trim()) formData.append('description', description.trim());
      if (imageFile) formData.append('image', imageFile);
      // NOTE: storeId is intentionally NOT appended — backend resolves it from JWT

      const res = await fetch(`/api/employee/products?storeId=${storeId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Failed to create product');

      setSuccess(true);
      resetForm();
      onProductAdded();

      // Close after brief success flash
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 800);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">Add Product</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Error */}
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4 flex justify-between items-start gap-2">
              <span className="text-sm">{error}</span>
              <button onClick={() => setError(null)} className="text-red-500 flex-shrink-0">✕</button>
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="bg-green-50 text-green-700 p-3 rounded-xl mb-4 text-sm font-medium">
              ✅ Product created successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">
                Product name *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Premium T-shirt"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
              />
            </div>

            {/* Price + Stock row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1">
                  Price (TND) *
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  placeholder="49.99"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1">
                  Stock *
                </label>
                <input
                  required
                  type="number"
                  step="1"
                  min="0"
                  value={stock}
                  onChange={e => setStock(e.target.value)}
                  placeholder="10"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Optional product description…"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none resize-none"
              />
            </div>

            {/* Image upload */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">
                Product image
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-[#1A4D8C] rounded-xl text-[#1A4D8C] text-sm hover:bg-[#EBF2FC] transition"
                >
                  <Upload className="h-4 w-4" /> Choose image
                </button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                />
                {imagePreview && (
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-gray-200 flex-shrink-0">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => { setImageFile(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                      className="absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >✕</button>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG, GIF — max 5 MB</p>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => { resetForm(); onClose(); }}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm text-[#334155] hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-[#1A4D8C] text-white rounded-xl text-sm font-semibold hover:bg-[#143D70] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading && <RefreshCw className="h-4 w-4 animate-spin" />}
                {loading ? 'Creating…' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
