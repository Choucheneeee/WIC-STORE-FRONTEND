// components/store/ProductsModal/ProductsModal.tsx
'use client';

import { useEffect, useState } from 'react';
import { X, Edit, Trash2, Plus, Save, RefreshCw } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string | null;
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
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    image: '',
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  // Fetch products when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchProducts();
    } else {
      // Reset state when modal closes
      setShowForm(false);
      setEditingId(null);
      setFormData({ name: '', price: '', stock: '', image: '' });
      setDeleteConfirm(null);
    }
  }, [isOpen]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/stores/${storeId}/products`, {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const payload = {
        name: formData.name,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
        image: formData.image || null,
      };

      let url = `/api/stores/${storeId}/products`;
      let method = 'POST';
      if (editingId) {
        url = `/api/stores/${storeId}/products/${editingId}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Erreur lors de la sauvegarde');
      }

      // Refresh list and reset form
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
      const res = await fetch(`/api/stores/${storeId}/products/${id}`, {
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

  const resetForm = () => {
    setFormData({ name: '', price: '', stock: '', image: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const startEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      stock: product.stock.toString(),
      image: product.image || '',
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const cancelForm = () => {
    resetForm();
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
          {/* Error banner */}
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {/* Add / Edit Form */}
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
                  <label>URL de l'image</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.image && (
                    <div className="image-preview">
                      <img src={formData.image} alt="Aperçu" />
                    </div>
                  )}
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={cancelForm}>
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

          {/* Add Product Button (if form hidden) */}
          {!showForm && (
            <button className="add-product-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Ajouter un produit
            </button>
          )}

          {/* Product List */}
          {loading ? (
            <div className="products-skeleton">
              {[1, 2, 3].map((i) => (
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
                      <img src={product.image} alt={product.name} />
                    </div>
                  )}
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <div className="product-meta">
                      <span className="price">{product.price.toFixed(2)} TND</span>
                      <span className={`stock ${product.stock <= 0 ? 'out' : product.stock < 5 ? 'low' : ''}`}>
                        Stock: {product.stock}
                      </span>
                    </div>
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
          <button className="btn-cancel" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
      <style>{`
/* Products Modal Styles */
.error-banner {
  background: #fee2e2;
  color: #b91c1c;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  font-size: 0.85rem;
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
.form-group input, .form-group textarea {
  width: 100%;
  padding: 0.6rem 0.8rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.9rem;
  transition: all 0.2s;
}
.form-group input:focus {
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
}
.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.2rem;
}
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
}
.add-product-btn:hover {
  background: #0e3a6b;
  transform: translateY(-1px);
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}
.product-card {
  background: white;
  border: 1.5px solid #e2e8f0;
  border-radius: 20px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: all 0.2s;
}
.product-card:hover {
  box-shadow: 0 8px 20px rgba(0,0,0,0.05);
  border-color: #cbd5e1;
}
.product-image {
  width: 100%;
  height: 140px;
  border-radius: 16px;
  overflow: hidden;
  background: #f1f5f9;
}
.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.product-info h4 {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.3rem;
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
.product-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 0.5rem;
  border-top: 1px solid #e2e8f0;
  padding-top: 0.75rem;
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
}
.icon-btn.edit {
  color: #1A4D8C;
}
.icon-btn.edit:hover {
  background: #e8f0fb;
}
.icon-btn.delete {
  color: #dc2626;
}
.icon-btn.delete:hover {
  background: #fee2e2;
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
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}
.skeleton-product-card {
  background: #f1f5f9;
  border-radius: 20px;
  padding: 1rem;
  animation: pulse 1.5s infinite;
}
.skeleton-img {
  height: 140px;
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
  0% { opacity: 0.6; }
  50% { opacity: 1; }
  100% { opacity: 0.6; }
}
.spin {
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

`}</style>
    </div>
  );
}
