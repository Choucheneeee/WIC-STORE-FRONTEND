'use client';

import { useEffect, useState } from 'react';
import { X, Edit, Trash2, Plus, Save, RefreshCw, FolderOpen, Tag } from 'lucide-react';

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

  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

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
      const res = await fetch(`/api/store/${storeId}/categories`, {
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
      const payload = { name: formData.name.trim(), description: formData.description.trim() };

      if (!payload.name) {
        setError('Le nom est requis');
        setSubmitting(false);
        return;
      }

      let url = `/api/store/${storeId}/categories`;
      let method = 'POST';
      if (editingId) {
        url = `/api/store/${storeId}/categories/${editingId}`;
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
      const res = await fetch(`/api/store/${storeId}/categories/${id}`, {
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
    setError(null);
  };

  const startEdit = (cat: Category) => {
    setFormData({ name: cat.name, description: cat.description || '' });
    setEditingId(cat.id);
    setShowForm(true);
    setDeleteConfirm(null);
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container categories-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="header-left">
            <div className="header-icon">
              <FolderOpen size={22} />
            </div>
            <div>
              <h2>Gestion des catégories</h2>
              <p className="header-subtitle">{categories.length} catégorie{categories.length > 1 ? 's' : ''}</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="modal-content">
          {/* Error Banner */}
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {/* Toolbar */}
          <div className="toolbar">
            {!showForm && (
              <button className="add-category-btn" onClick={() => setShowForm(true)}>
                <Plus size={18} />
                <span>Nouvelle catégorie</span>
              </button>
            )}
            {categories.length > 0 && (
              <div className="search-wrapper">
                <input
                  type="text"
                  placeholder="Rechercher une catégorie…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            )}
          </div>

          {/* Form */}
          {showForm && (
            <div className="category-form-card">
              <div className="form-header">
                <Tag size={18} />
                <h3>{editingId ? 'Modifier la catégorie' : 'Ajouter une catégorie'}</h3>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nom de la catégorie <span className="required">*</span></label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ex: Soins visage, Accessoires, …"
                    required
                    autoFocus
                  />
                </div>
                <div className="form-group">
                  <label>Description <span className="optional">(optionnelle)</span></label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Une brève description de cette catégorie"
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

          {/* Loading */}
          {loading && (
            <div className="categories-skeleton">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="skeleton-category-item">
                  <div className="skeleton-text" />
                  <div className="skeleton-text short" />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && categories.length === 0 && !showForm && (
            <div className="empty-state">
              <div className="empty-icon">📂</div>
              <p className="empty-title">Aucune catégorie</p>
              <p className="empty-hint">Créez votre première catégorie pour organiser vos produits.</p>
              <button className="add-category-btn primary" onClick={() => setShowForm(true)}>
                <Plus size={18} /> Créer une catégorie
              </button>
            </div>
          )}

          {/* List */}
          {!loading && categories.length > 0 && (
            <div className="categories-list">
              {filteredCategories.length === 0 && searchTerm ? (
                <div className="empty-search">
                  <p>Aucune catégorie ne correspond à « {searchTerm} »</p>
                </div>
              ) : (
                filteredCategories.map((cat) => (
                  <div key={cat.id} className="category-item">
                    <div className="category-info">
                      <div className="category-dot" />
                      <div>
                        <h4>{cat.name}</h4>
                        {cat.description && <p>{cat.description}</p>}
                      </div>
                    </div>
                    <div className="category-actions">
                      {deleteConfirm === cat.id ? (
                        <div className="delete-confirm">
                          <span>Confirmer ?</span>
                          <button className="confirm-yes" onClick={() => handleDelete(cat.id)}>Oui</button>
                          <button className="confirm-no" onClick={() => setDeleteConfirm(null)}>Non</button>
                        </div>
                      ) : (
                        <>
                          <button className="icon-btn edit" onClick={() => startEdit(cat)} title="Modifier">
                            <Edit size={16} />
                          </button>
                          <button className="icon-btn delete" onClick={() => setDeleteConfirm(cat.id)} title="Supprimer">
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>

      <style jsx>{`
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
        .categories-modal .modal-container {
          max-width: 680px;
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
        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .header-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: #1A4D8C;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-header h2 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 700;
          color: #0f172a;
        }
        .header-subtitle {
          margin: 0;
          font-size: 0.8rem;
          color: #64748b;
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

        /* Toolbar */
        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.5rem;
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
          transition: all 0.2s;
          box-shadow: 0 2px 6px rgba(26, 77, 140, 0.25);
        }
        .add-category-btn:hover {
          background: #0e3a6b;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(26, 77, 140, 0.35);
        }
        .add-category-btn.primary {
          background: #1A4D8C;
          padding: 0.7rem 1.5rem;
          font-size: 0.9rem;
        }
        .search-wrapper {
          flex: 1;
          max-width: 300px;
          margin-left: auto;
        }
        .search-input {
          width: 100%;
          padding: 0.5rem 1rem 0.5rem 2.2rem;
          border-radius: 40px;
          border: 1px solid #e2e8f0;
          font-size: 0.85rem;
          background: white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='m21 21-4.35-4.35'/%3E%3C/svg%3E") no-repeat 12px center;
          transition: all 0.2s;
        }
        .search-input:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 3px rgba(26, 77, 140, 0.1);
        }

        /* Form */
        .category-form-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          animation: slideDown 0.3s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .form-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          color: #1A4D8C;
        }
        .form-header h3 {
          margin: 0;
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          font-weight: 600;
          font-size: 0.85rem;
          color: #1e293b;
          margin-bottom: 0.3rem;
        }
        .form-group .required {
          color: #e53e3e;
        }
        .form-group .optional {
          color: #94a3b8;
          font-weight: 400;
        }
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.7rem 1rem;
          border-radius: 12px;
          border: 1px solid #cbd5e1;
          font-size: 0.9rem;
          transition: all 0.2s;
          background: white;
        }
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 3px rgba(26, 77, 140, 0.1);
        }
        .form-group textarea {
          resize: vertical;
          min-height: 60px;
        }
        .form-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          margin-top: 0.5rem;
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

        /* Empty state */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          text-align: center;
        }
        .empty-icon {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }
        .empty-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.25rem 0;
        }
        .empty-hint {
          color: #64748b;
          font-size: 0.9rem;
          margin: 0 0 1.5rem 0;
        }
        .empty-search {
          text-align: center;
          padding: 2rem 1rem;
          color: #94a3b8;
        }

        /* List */
        .categories-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .category-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          border: 1px solid #edf2f7;
          border-radius: 16px;
          padding: 0.9rem 1.2rem;
          transition: all 0.2s;
        }
        .category-item:hover {
          border-color: #cbd5e1;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }
        .category-info {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          flex: 1;
          min-width: 0;
        }
        .category-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #1A4D8C;
          flex-shrink: 0;
        }
        .category-info h4 {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 600;
          color: #0f172a;
          word-break: break-word;
        }
        .category-info p {
          margin: 0;
          font-size: 0.8rem;
          color: #64748b;
          word-break: break-word;
        }
        .category-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
          color: #94a3b8;
        }
        .icon-btn:hover {
          background: #f1f5f9;
        }
        .icon-btn.edit:hover {
          color: #1A4D8C;
          background: #ebf2fc;
        }
        .icon-btn.delete:hover {
          color: #dc2626;
          background: #fee2e2;
        }
        .delete-confirm {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
        }
        .delete-confirm span {
          color: #475569;
          font-weight: 500;
        }
        .delete-confirm button {
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.75rem;
        }
        .delete-confirm .confirm-yes {
          background: #dc2626;
          color: white;
        }
        .delete-confirm .confirm-yes:hover {
          background: #b91c1c;
        }
        .delete-confirm .confirm-no {
          background: #e2e8f0;
          color: #334155;
        }
        .delete-confirm .confirm-no:hover {
          background: #cbd5e1;
        }

        /* Skeleton */
        .categories-skeleton {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .skeleton-category-item {
          background: #f1f5f9;
          border-radius: 16px;
          padding: 1rem;
        }
        .skeleton-text {
          height: 16px;
          background: #e2e8f0;
          border-radius: 8px;
          margin-bottom: 0.4rem;
          animation: pulse 1.5s ease-in-out infinite;
        }
        .skeleton-text.short {
          width: 60%;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        /* Responsive */
        @media (max-width: 640px) {
          .categories-modal .modal-container {
            max-width: 95vw;
            border-radius: 20px;
          }
          .modal-header,
          .modal-content,
          .modal-actions {
            padding-left: 1.2rem;
            padding-right: 1.2rem;
          }
          .toolbar {
            flex-direction: column;
            align-items: stretch;
          }
          .search-wrapper {
            max-width: none;
          }
          .category-item {
            flex-wrap: wrap;
            gap: 0.5rem;
          }
          .category-actions {
            margin-left: auto;
          }
          .delete-confirm {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}