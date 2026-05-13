// components/store/CategoriesModal/CategoriesModal.tsx
'use client';

import { useEffect, useState } from 'react';
import { X, Edit, Trash2, Plus, Save, RefreshCw, GripVertical } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description?: string;
  order?: number;
  created_at?: string;
}

interface CategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export default function CategoriesModal({ isOpen, onClose, storeId }: CategoriesModalProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
    } else {
      resetForm();
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/stores/${storeId}/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors du chargement des catégories');
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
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
      const payload = { name: formData.name, description: formData.description };

      let url = `/api/stores/${storeId}/categories`;
      let method = 'POST';
      if (editingId) {
        url = `/api/stores/${storeId}/categories/${editingId}`;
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

      await fetchCategories();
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
      const res = await fetch(`/api/stores/${storeId}/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      await fetchCategories();
      setDeleteConfirm(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '' });
    setEditingId(null);
    setShowForm(false);
    setDeleteConfirm(null);
  };

  const startEdit = (cat: Category) => {
    setFormData({ name: cat.name, description: cat.description || '' });
    setEditingId(cat.id);
    setShowForm(true);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container categories-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Gestion des catégories</h2>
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
            <div className="category-form-card">
              <h3>{editingId ? 'Modifier la catégorie' : 'Ajouter une catégorie'}</h3>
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
                  <label>Description (optionnelle)</label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description de la catégorie"
                  />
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
            <button className="add-category-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Nouvelle catégorie
            </button>
          )}

          {loading ? (
            <div className="categories-skeleton">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton-category-item">
                  <div className="skeleton-text" />
                  <div className="skeleton-text short" />
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="empty-state">
              <p>Aucune catégorie.</p>
              <p className="empty-hint">Cliquez sur "Nouvelle catégorie" pour commencer.</p>
            </div>
          ) : (
            <div className="categories-list">
              {categories.map((cat) => (
                <div key={cat.id} className="category-item">
                  <div className="category-info">
                    <h4>{cat.name}</h4>
                    {cat.description && <p>{cat.description}</p>}
                  </div>
                  <div className="category-actions">
                    <button className="icon-btn edit" onClick={() => startEdit(cat)}>
                      <Edit size={16} />
                    </button>
                    {deleteConfirm === cat.id ? (
                      <div className="delete-confirm">
                        <span>Confirmer ?</span>
                        <button className="confirm-yes" onClick={() => handleDelete(cat.id)}>Oui</button>
                        <button className="confirm-no" onClick={() => setDeleteConfirm(null)}>Non</button>
                      </div>
                    ) : (
                      <button className="icon-btn delete" onClick={() => setDeleteConfirm(cat.id)}>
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


<style >{`
/* Categories Modal specific styles */
.categories-modal .modal-container {
  max-width: 700px;
  width: 90vw;
  height: auto;
  max-height: 85vh;
}

.category-form-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}
.category-form-card h3 {
  font-size: 1rem;
  font-weight: 700;
  color: #1A4D8C;
  margin-bottom: 1rem;
}
.add-category-btn {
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
.add-category-btn:hover {
  background: #0e3a6b;
}
.categories-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1rem;
  transition: all 0.2s;
}
.category-item:hover {
  border-color: #cbd5e1;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.category-info h4 {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.2rem;
}
.category-info p {
  font-size: 0.8rem;
  color: #64748b;
}
.category-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
.categories-skeleton {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.skeleton-category-item {
  background: #f1f5f9;
  border-radius: 16px;
  padding: 1rem;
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
`}</style>