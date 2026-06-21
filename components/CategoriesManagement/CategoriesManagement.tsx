'use client';
import { useState, useEffect } from 'react';
import { Tags, Edit, Trash2, X, RefreshCw, Plus } from 'lucide-react';

interface Category {
  id: number;
  [key: string]: any;
}

// Skeleton Row Component
function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      {[...Array(4)].map((_, i) => (
        <td key={i} className="px-5 py-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  );
}

// Create/Edit Category Modal
function CategoryModal({
  isOpen,
  onClose,
  onSuccess,
  initialData,
  getApiUrl,
  nameField,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: Category;
  getApiUrl: (categoryId?: number) => string;
  nameField: string;
}) {
  const [form, setForm] = useState({ [nameField]: '', description: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setForm({ [nameField]: initialData[nameField], description: initialData.description });
    } else {
      setForm({ [nameField]: '', description: '' });
    }
    setError(null);
  }, [initialData, nameField]);

  const reset = () => {
    setForm({ [nameField]: '', description: '' });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Not authenticated');

      const url = getApiUrl(initialData?.id);
      const method = initialData ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Failed to save category');

      reset();
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">
            {initialData ? 'Edit Category' : 'Add Category'}
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4 flex justify-between items-start gap-2">
              <span className="text-sm">{error}</span>
              <button onClick={() => setError(null)} className="text-red-500 flex-shrink-0">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Category Name */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Nom de la catégorie *</label>
              <div className="relative">
                <Tags className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="text"
                  value={form[nameField]}
                  onChange={(e) => setForm({ ...form, [nameField]: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="e.g., Café"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                placeholder="Optional description"
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => { reset(); onClose(); }}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm text-[#334155] hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-[#1A4D8C] text-white rounded-xl text-sm font-semibold hover:bg-[#143D70] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {submitting && <RefreshCw className="h-4 w-4 animate-spin" />}
                {submitting ? 'Saving…' : initialData ? 'Update' : 'Créer une catégorie'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CategoriesManagement({
  getApiUrl,
  fetchCategories,
  title = 'Categories',
  description = 'Manage store categories',
  allowEditDelete = true,
  nameField = 'name',
}: {
  getApiUrl: (categoryId?: number) => string;
  fetchCategories: () => Promise<Category[]>;
  title?: string;
  description?: string;
  allowEditDelete?: boolean;
  nameField?: string;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const cats = await fetchCategories();
      setCategories(cats);
    } catch {
      setError('Could not reach the server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCategories(); }, []);

  const handleDeleteCategory = async (id: number) => {
    if (!confirm('Delete this category permanently?')) return;

    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(getApiUrl(id), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete category');

      setCategories(categories.filter((c) => c.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleAddCategory = () => {
    setEditingCategory(undefined);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="mt-0 pt-0">
        <h1 className="text-2xl font-bold text-[#1A4D8C]">{title}</h1>
        <p className="text-sm text-[#334155]/70">{description}</p>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3 border-b border-gray-100 flex justify-between items-center flex-wrap gap-2">
          <h3 className="text-md font-semibold text-[#1A4D8C]">All Categories</h3>
          {allowEditDelete && (
            <button
              className="bg-[#1A4D8C] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-opacity-90 transition shadow-sm"
              onClick={handleAddCategory}
            >
              <Plus className="h-4 w-4 inline mr-1" /> Créer une catégorie
            </button>
          )}
        </div>

        {/* Error Banner */}
        {error && !loading && (
          <div className="px-5 py-3 text-sm text-red-600 bg-red-50 border-b border-red-100">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-[#334155]">
              <tr>
                <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Nom</th>
                <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Description</th>
                {allowEditDelete && (
                  <th className="px-5 py-3 text-left font-semibold text-xs uppercase tracking-wider">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Loading Skeletons */}
              {loading && [0, 1, 2].map((i) => <SkeletonRow key={i} />)}

              {/* Empty State */}
              {!loading && !error && categories.length === 0 && (
                <tr>
                  <td colSpan={allowEditDelete ? 3 : 2} className="px-5 py-10 text-center text-sm text-gray-400">
                    No categories yet
                  </td>
                </tr>
              )}

              {/* Data Rows */}
              {!loading && categories.map((category) => (
                <tr key={category.id} className="hover:bg-[#EBF2FC]/30 transition">
                  <td className="px-5 py-3 whitespace-nowrap font-medium">
                    <div className="flex items-center gap-2">
                      <Tags className="h-4 w-4 text-[#1A4D8C] flex-shrink-0" />
                      <span>{category[nameField]}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-gray-600">
                    {category.description || <span className="text-gray-400 italic">No description</span>}
                  </td>
                  {allowEditDelete && (
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCategory(category)}
                          className="p-1 rounded-md hover:bg-[#EBF2FC] transition"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4 text-[#1A4D8C]" />
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="p-1 rounded-md hover:bg-gray-100 transition"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4 text-[#FF6B6B]" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Modal */}
      {allowEditDelete && (
        <CategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={loadCategories}
          initialData={editingCategory}
          getApiUrl={getApiUrl}
          nameField={nameField}
        />
      )}
    </div>
  );
}
