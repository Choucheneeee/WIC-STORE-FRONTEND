'use client';

import { useEffect, useState } from 'react';
import { X, Edit, Trash2, Plus, Save, RefreshCw, Tag } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface Product {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  image: string | null;
  category?: Category | null;
  created_at?: string;
}

interface ProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export default function ProductsModal({ isOpen, onClose, storeId }: ProductsModalProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state for add/edit
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3100';

  useEffect(() => {
    if (isOpen) {
      fetchProducts();
      fetchCategories();
    } else {
      resetForm();
      setDeleteConfirm(null);
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/store/${storeId}/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/product/${storeId}/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors du chargement des produits');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (path: string | null): string | undefined => {
    if (!path) return undefined;
    return `${BACKEND_URL}${path}`;
  };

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
    setFormData({ name: '', description: '', price: '', stock: '', categoryId: '' });
    setImageFile(null);
    setImagePreview(null);
    setEditingId(null);
    setShowForm(false);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('stock', formData.stock);
      if (formData.categoryId) formDataToSend.append('categoryId', formData.categoryId);
      if (imageFile) formDataToSend.append('image', imageFile);

      // ✅ For adding: use /api/product/add proxy route
      // For editing: use the direct backend path (needs a Next.js proxy route for PUT)
      let url, method;
      if (editingId) {
        url = `/api/product/${storeId}/products/${editingId}`;
        method = 'PUT';
      } else {
        url = `/api/product/add`;
        method = 'POST';
        // storeId must be included in FormData for the proxy
        formDataToSend.append('storeId', storeId);
      }

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formDataToSend,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Erreur lors de la sauvegarde');
      }

      await fetchProducts();
      resetForm();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/product/${storeId}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      await fetchProducts();
      setDeleteConfirm(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      stock: product.stock.toString(),
      categoryId: product.category?.id ? String(product.category.id) : '',
    });
    setImagePreview(getImageUrl(product.image) ?? null);
    setImageFile(null);
    setEditingId(product.id);
    setShowForm(true);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Gestion des produits</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-content">
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {showForm && (
            <div className="product-form-card">
              <h3>{editingId ? 'Modifier le produit' : 'Ajouter un produit'}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nom *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brève description du produit"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Prix (TND) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock *</label>
                    <input
                      type="number"
                      step="1"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Catégorie</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  >
                    <option value="">Aucune</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Image</label>
                  <input type="file" accept="image/*" onChange={handleImageChange} />
                  {imagePreview && (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Aperçu" />
                      <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); }}>✕</button>
                    </div>
                  )}
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={resetForm}>
                    Annuler
                  </button>
                  <button type="submit" className="btn-confirm" disabled={submitting}>
                    {submitting ? <RefreshCw size={16} className="spin" /> : <Save size={16} />}
                    {editingId ? 'Mettre à jour' : 'Ajouter'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* {!showForm && (
            <button className="add-product-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Ajouter un produit
            </button>
          )} */}

          {loading ? (
            <div className="products-skeleton">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton-product-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-text" />
                  <div className="skeleton-text short" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <p>Aucun produit pour le moment.</p>
              <p className="empty-hint">Cliquez sur "Ajouter un produit" pour commencer.</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  {product.image && (
                    <div className="product-image">
                      <img src={getImageUrl(product.image)} alt={product.name} />
                    </div>
                  )}
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    {product.description && <p className="product-description">{product.description}</p>}
                    <div className="product-meta">
                      <span className="price">{product.price} TND</span>
                      <span className={`stock ${product.stock <= 0 ? 'out' : product.stock < 5 ? 'low' : ''}`}>
                        Stock: {product.stock}
                      </span>
                    </div>
                    {product.category && (
                      <div className="product-category">
                        <Tag size={14} />
                        <span>{product.category.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="product-actions">
                    <button className="icon-btn edit" onClick={() => startEdit(product)}>
                      <Edit size={16} />
                    </button>
                    {deleteConfirm === product.id ? (
                      <div className="delete-confirm">
                        <span>Confirmer ?</span>
                        <button className="confirm-yes" onClick={() => handleDelete(product.id)}>Oui</button>
                        <button className="confirm-no" onClick={() => setDeleteConfirm(null)}>Non</button>
                      </div>
                    ) : (
                      <button className="icon-btn delete" onClick={() => setDeleteConfirm(product.id)}>
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Fermer</button>
        </div>
      </div>

      <style>{`
        /* Products Modal Styles */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .modal-container {
          max-width: 820px;
          width: 92vw;
          height: auto;
          max-height: 85vh;
          background: white;
          border-radius: 28px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          border-bottom: 1px solid #edf2f7;
          background: #fafcff;
        }
        .modal-header h2 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
        }
        .modal-close {
          background: none;
          border: none;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #94a3b8;
          transition: all 0.2s;
        }
        .modal-close:hover {
          background: #f1f5f9;
          color: #1A4D8C;
        }
        .modal-content {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem 2rem;
        }
        .modal-actions {
          padding: 1rem 2rem;
          border-top: 1px solid #edf2f7;
          display: flex;
          justify-content: flex-end;
        }
        .btn-cancel {
          padding: 0.5rem 1.2rem;
          border-radius: 40px;
          border: 1px solid #cbd5e1;
          background: white;
          color: #334155;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-cancel:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }

        /* Error banner */
        .error-banner {
          background: #fee2e2;
          color: #b91c1c;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          font-size: 0.85rem;
          border-left: 4px solid #b91c1c;
        }
        .error-banner button {
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          color: #b91c1c;
        }

        .product-form-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          animation: slideDown 0.3s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .product-form-card h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: #1A4D8C;
          margin-bottom: 1rem;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 0.3rem;
          color: #334155;
        }
        .form-group input, .form-group textarea, .form-group select {
          width: 100%;
          padding: 0.6rem 0.8rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          font-family: inherit;
          font-size: 0.9rem;
          transition: all 0.2s;
          background: white;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 3px rgba(26,77,140,0.1);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .image-preview {
          margin-top: 0.5rem;
          width: 80px;
          height: 80px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          position: relative;
        }
        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .image-preview button {
          position: absolute;
          top: 4px;
          right: 4px;
          background: rgba(0,0,0,0.6);
          color: white;
          border: none;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          cursor: pointer;
          font-size: 12px;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1.2rem;
        }
        .btn-confirm {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.2rem;
          border-radius: 40px;
          background: #1A4D8C;
          color: white;
          border: none;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-confirm:hover {
          background: #0e3a6b;
        }
        .btn-confirm:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Add button */
        .add-product-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #1A4D8C;
          color: white;
          border: none;
          border-radius: 40px;
          padding: 0.6rem 1.2rem;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          margin-bottom: 1.5rem;
          transition: all 0.2s;
          box-shadow: 0 2px 6px rgba(26,77,140,0.25);
        }
        .add-product-btn:hover {
          background: #0e3a6b;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(26,77,140,0.35);
        }

        /* Products grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.2rem;
        }
        .product-card {
          background: white;
          border: 1.5px solid #edf2f7;
          border-radius: 20px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: all 0.2s;
        }
        .product-card:hover {
          border-color: #cbd5e1;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
        }
        .product-image {
          width: 100%;
          height: 150px;
          border-radius: 16px;
          overflow: hidden;
          background: #f1f5f9;
        }
        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .product-info {
          flex: 1;
        }
        .product-info h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.2rem 0;
        }
        .product-description {
          font-size: 0.8rem;
          color: #64748b;
          margin: 0 0 0.5rem 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
        }
        .price {
          font-weight: 700;
          color: #1A4D8C;
        }
        .stock {
          color: #16a34a;
          font-weight: 500;
        }
        .stock.low { color: #d97706; }
        .stock.out { color: #dc2626; }
        .product-category {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.75rem;
          color: #64748b;
          background: #f1f5f9;
          padding: 0.2rem 0.6rem;
          border-radius: 40px;
          width: fit-content;
          margin-top: 0.3rem;
        }
        .product-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
          margin-top: 0.3rem;
          border-top: 1px solid #edf2f7;
          padding-top: 0.6rem;
        }
        .icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: #94a3b8;
        }
        .icon-btn.edit:hover {
          background: #ebf2fc;
          color: #1A4D8C;
        }
        .icon-btn.delete:hover {
          background: #fee2e2;
          color: #dc2626;
        }
        .delete-confirm {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.7rem;
          background: #fee2e2;
          padding: 0.2rem 0.6rem;
          border-radius: 40px;
        }
        .delete-confirm button {
          border: none;
          background: white;
          padding: 0.2rem 0.6rem;
          border-radius: 30px;
          font-size: 0.7rem;
          cursor: pointer;
          font-weight: 600;
        }
        .delete-confirm .confirm-yes {
          background: #dc2626;
          color: white;
        }
        .delete-confirm .confirm-no {
          background: #cbd5e1;
        }

        /* Empty / Skeleton */
        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: #64748b;
        }
        .empty-hint {
          font-size: 0.8rem;
          margin-top: 0.5rem;
        }
        .products-skeleton {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.2rem;
        }
        .skeleton-product-card {
          background: #f1f5f9;
          border-radius: 20px;
          padding: 1rem;
          animation: pulse 1.5s infinite;
        }
        .skeleton-img {
          height: 150px;
          background: #e2e8f0;
          border-radius: 16px;
          margin-bottom: 0.8rem;
        }
        .skeleton-text {
          height: 14px;
          background: #e2e8f0;
          border-radius: 8px;
          margin-bottom: 0.5rem;
        }
        .skeleton-text.short {
          width: 60%;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        /* Responsive */
        @media (max-width: 640px) {
          .modal-container {
            max-width: 95vw;
            border-radius: 20px;
          }
          .modal-header,
          .modal-content,
          .modal-actions {
            padding-left: 1.2rem;
            padding-right: 1.2rem;
          }
          .form-row {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .products-grid,
          .products-skeleton {
            grid-template-columns: 1fr;
          }
          .product-card {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .product-image {
            width: 80px;
            height: 80px;
          }
          .product-actions {
            width: 100%;
            justify-content: flex-start;
          }
        }
      `}</style>
    </div>
  );
}