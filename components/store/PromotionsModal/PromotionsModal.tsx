// components/store/PromotionsModal/PromotionsModal.tsx
'use client';

import { useEffect, useState } from 'react';
import { X, Edit, Trash2, Plus, Save, RefreshCw, Calendar, Tag, ShoppingBag, Layers } from 'lucide-react';

interface Promotion {
  id: number;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  applies_to: 'all' | 'specific_products' | 'specific_categories';
  product_ids?: number[];
  category_ids?: number[];
  start_date: string;
  end_date: string;
  usage_limit?: number;
  is_active: boolean;
  created_at?: string;
}

interface Product {
  id: number;
  name: string;
}

interface Category {
  id: number;
  name: string;
}

interface PromotionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export default function PromotionsModal({ isOpen, onClose, storeId }: PromotionsModalProps) {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState<Partial<Promotion>>({
    name: '',
    type: 'percentage',
    value: 0,
    applies_to: 'all',
    product_ids: [],
    category_ids: [],
    start_date: '',
    end_date: '',
    usage_limit: undefined,
    is_active: true,
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchPromotions();
      fetchProductsAndCategories();
    } else {
      resetForm();
    }
  }, [isOpen]);

  const fetchPromotions = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/stores/${storeId}/promotions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors du chargement des promotions');
      const data = await res.json();
      setPromotions(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsAndCategories = async () => {
    try {
      const token = localStorage.getItem('token');
      const [productsRes, categoriesRes] = await Promise.all([
        fetch(`/api/stores/${storeId}/products`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/stores/${storeId}/categories`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setProducts(Array.isArray(productsData) ? productsData : []);
      }
      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json();
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      }
    } catch (err) {
      console.error('Failed to load products/categories', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const payload = { ...formData };

      let url = `/api/stores/${storeId}/promotions`;
      let method = 'POST';
      if (editingId) {
        url = `/api/stores/${storeId}/promotions/${editingId}`;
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

      await fetchPromotions();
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
      const res = await fetch(`/api/stores/${storeId}/promotions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      await fetchPromotions();
      setDeleteConfirm(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'percentage',
      value: 0,
      applies_to: 'all',
      product_ids: [],
      category_ids: [],
      start_date: '',
      end_date: '',
      usage_limit: undefined,
      is_active: true,
    });
    setEditingId(null);
    setShowForm(false);
    setDeleteConfirm(null);
  };

  const startEdit = (promo: Promotion) => {
    setFormData({
      name: promo.name,
      type: promo.type,
      value: promo.value,
      applies_to: promo.applies_to,
      product_ids: promo.product_ids || [],
      category_ids: promo.category_ids || [],
      start_date: promo.start_date.slice(0, 16),
      end_date: promo.end_date.slice(0, 16),
      usage_limit: promo.usage_limit,
      is_active: promo.is_active,
    });
    setEditingId(promo.id);
    setShowForm(true);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('fr-FR');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container promotions-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Gestion des promotions</h2>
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
            <div className="promo-form-card">
              <h3>{editingId ? 'Modifier la promotion' : 'Ajouter une promotion'}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nom de la promotion *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Ex: Soldes d'été"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Type *</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as 'percentage' | 'fixed' })}
                    >
                      <option value="percentage">Pourcentage (%)</option>
                      <option value="fixed">Montant fixe (TND)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Valeur *</label>
                    <input
                      type="number"
                      step={formData.type === 'percentage' ? 1 : 0.01}
                      min={0}
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Appliquer à *</label>
                  <select
                    value={formData.applies_to}
                    onChange={(e) => setFormData({ ...formData, applies_to: e.target.value as any, product_ids: [], category_ids: [] })}
                  >
                    <option value="all">Tous les produits</option>
                    <option value="specific_products">Produits spécifiques</option>
                    <option value="specific_categories">Catégories spécifiques</option>
                  </select>
                </div>

                {formData.applies_to === 'specific_products' && (
                  <div className="form-group">
                    <label>Sélectionner les produits</label>
                    <div className="checkbox-group">
                      {products.map(p => (
                        <label key={p.id} className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={formData.product_ids?.includes(p.id) || false}
                            onChange={(e) => {
                              const ids = formData.product_ids || [];
                              if (e.target.checked) setFormData({ ...formData, product_ids: [...ids, p.id] });
                              else setFormData({ ...formData, product_ids: ids.filter(id => id !== p.id) });
                            }}
                          />
                          {p.name}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {formData.applies_to === 'specific_categories' && (
                  <div className="form-group">
                    <label>Sélectionner les catégories</label>
                    <div className="checkbox-group">
                      {categories.map(c => (
                        <label key={c.id} className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={formData.category_ids?.includes(c.id) || false}
                            onChange={(e) => {
                              const ids = formData.category_ids || [];
                              if (e.target.checked) setFormData({ ...formData, category_ids: [...ids, c.id] });
                              else setFormData({ ...formData, category_ids: ids.filter(id => id !== c.id) });
                            }}
                          />
                          {c.name}
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label>Date de début *</label>
                    <input
                      type="datetime-local"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Date de fin *</label>
                    <input
                      type="datetime-local"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Limite d'utilisation (optionnel)</label>
                    <input
                      type="number"
                      min={1}
                      value={formData.usage_limit || ''}
                      onChange={(e) => setFormData({ ...formData, usage_limit: e.target.value ? parseInt(e.target.value) : undefined })}
                      placeholder="Illimité"
                    />
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      />
                      Active
                    </label>
                  </div>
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

          {!showForm && (
            <button className="add-promo-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Nouvelle promotion
            </button>
          )}

          {loading ? (
            <div className="promos-skeleton">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton-promo-item">
                  <div className="skeleton-text" />
                  <div className="skeleton-text short" />
                </div>
              ))}
            </div>
          ) : promotions.length === 0 ? (
            <div className="empty-state">
              <p>Aucune promotion active.</p>
              <p className="empty-hint">Cliquez sur "Nouvelle promotion" pour commencer.</p>
            </div>
          ) : (
            <div className="promotions-list">
              {promotions.map(promo => (
                <div key={promo.id} className={`promo-item ${!promo.is_active ? 'inactive' : ''}`}>
                  <div className="promo-info">
                    <div className="promo-header">
                      <h4>{promo.name}</h4>
                      <span className={`promo-badge ${promo.type}`}>
                        {promo.type === 'percentage' ? `${promo.value}%` : `${promo.value} TND`}
                      </span>
                    </div>
                    <div className="promo-details">
                      <span className="promo-scope">
                        {promo.applies_to === 'all' && '📦 Tous les produits'}
                        {promo.applies_to === 'specific_products' && `🛍️ ${promo.product_ids?.length} produit(s)`}
                        {promo.applies_to === 'specific_categories' && `📁 ${promo.category_ids?.length} catégorie(s)`}
                      </span>
                      <span className="promo-date">
                        <Calendar size={12} />
                        {formatDate(promo.start_date)} → {formatDate(promo.end_date)}
                      </span>
                      {promo.usage_limit && (
                        <span className="promo-limit">🔁 Max {promo.usage_limit} utilisations</span>
                      )}
                    </div>
                  </div>
                  <div className="promo-actions">
                    <button className="icon-btn edit" onClick={() => startEdit(promo)}>
                      <Edit size={16} />
                    </button>
                    {deleteConfirm === promo.id ? (
                      <div className="delete-confirm">
                        <span>Confirmer ?</span>
                        <button className="confirm-yes" onClick={() => handleDelete(promo.id)}>Oui</button>
                        <button className="confirm-no" onClick={() => setDeleteConfirm(null)}>Non</button>
                      </div>
                    ) : (
                      <button className="icon-btn delete" onClick={() => setDeleteConfirm(promo.id)}>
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
    </div>
  );
}

<style>{`
        /* Promotions Modal specific styles */
        .promotions-modal .modal-container {
        max-width: 800px;
        width: 90vw;
        height: auto;
        max-height: 85vh;
        }

        .promo-form-card {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        }
        .promo-form-card h3 {
        font-size: 1rem;
        font-weight: 700;
        color: #1A4D8C;
        margin-bottom: 1rem;
        }
        .add-promo-btn {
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
        }
        .add-promo-btn:hover {
        background: #0e3a6b;
        }
        .promotions-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        }
        .promo-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 1rem;
        transition: all 0.2s;
        }
        .promo-item.inactive {
        opacity: 0.6;
        background: #f8fafc;
        }
        .promo-info {
        flex: 1;
        }
        .promo-header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
        flex-wrap: wrap;
        }
        .promo-header h4 {
        font-size: 0.95rem;
        font-weight: 700;
        color: #0f172a;
        }
        .promo-badge {
        font-size: 0.7rem;
        font-weight: 700;
        padding: 0.2rem 0.6rem;
        border-radius: 20px;
        }
        .promo-badge.percentage {
        background: #dcfce7;
        color: #15803d;
        }
        .promo-badge.fixed {
        background: #fef3c7;
        color: #b45309;
        }
        .promo-details {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        font-size: 0.7rem;
        color: #64748b;
        }
        .promo-details span {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        }
        .promo-actions {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        }
        .checkbox-group {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        max-height: 150px;
        overflow-y: auto;
        padding: 0.5rem;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        }
        .checkbox-label {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        font-size: 0.8rem;
        cursor: pointer;
        }
        .promos-skeleton {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        }
        .skeleton-promo-item {
        background: #f1f5f9;
        border-radius: 16px;
        padding: 1rem;
        }
  `}</style>