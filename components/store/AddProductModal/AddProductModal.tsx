'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Upload, RefreshCw, Image as ImageIcon, ChevronDown } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onProductAdded?: () => void;
}

export default function AddProductModal({ isOpen, onClose, storeId, onProductAdded }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch categories when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const fetchCategories = async () => {
      setLoadingCategories(true);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/store/${storeId}/categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch categories');
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
        // Auto-select first category if available
        if (data.length > 0) setCategoryId(String(data[0].id));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, [isOpen, storeId]);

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
    setCategoryId(categories.length > 0 ? String(categories[0].id) : '');
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError(null);

  try {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Non authentifié');

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('price', price);
    formData.append('stock', stock);
    formData.append('description', description.trim());
    formData.append('storeId', storeId); // storeId is a string prop
    if (categoryId) formData.append('categoryId', categoryId);
    if (imageFile) formData.append('image', imageFile);

    // ✅ Use the Next.js proxy route (not the direct backend path)
    const res = await fetch(`/api/product/add`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.message || 'Erreur lors de la création');
    }

    resetForm();
    onProductAdded?.();
    onClose();
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container add-product-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Ajouter un produit</h2>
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

          <form onSubmit={handleSubmit} className="add-product-form">
            <div className="form-group">
              <label>Nom du produit *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Ex: T-shirt premium"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Prix (TND) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  placeholder="49.99"
                />
              </div>
              <div className="form-group">
                <label>Stock *</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                  placeholder="10"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description du produit</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivvez votre produit en quelques lignes..."
                rows={4}
              />
              <p className="field-hint">La description est facultative, mais recommandée.</p>
            </div>

            <div className="form-group">
              <label>Catégorie</label>
              {loadingCategories ? (
                <div className="category-loading">Chargement des catégories…</div>
              ) : categories.length === 0 ? (
                <div className="category-empty">
                  <span>Aucune catégorie disponible</span>
                  <button
                    type="button"
                    className="create-category-link"
                    onClick={() => {
                      // close this modal and open categories modal? Not trivial, we'll just alert.
                      alert('Veuillez créer une catégorie depuis la section "Catégories" du tableau de bord.');
                    }}
                  >
                    + Créer une catégorie
                  </button>
                </div>
              ) : (
                <div className="select-wrapper">
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="category-select"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="select-chevron" />
                </div>
              )}
              <p className="field-hint">Sélectionnez la catégorie de ce produit.</p>
            </div>

            <div className="form-group">
              <label>Image du produit</label>
              <div className="image-upload-area">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  ref={fileInputRef}
                  id="product-image"
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  className="upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={16} /> Choisir une image
                </button>
                {imagePreview && (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Aperçu" />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
              <p className="field-hint">Formats acceptés: JPG, PNG, GIF (max 5MB)</p>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Annuler
              </button>
              <button type="submit" className="btn-confirm" disabled={loading}>
                {loading ? <RefreshCw size={16} className="spin" /> : null}
                {loading ? 'Création...' : 'Créer le produit'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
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

        .add-product-modal .modal-container {
          max-width: 650px;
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

        .add-product-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .form-group label {
          font-weight: 600;
          font-size: 0.85rem;
          color: #1e293b;
        }
        .form-group input,
        .form-group select {
          padding: 0.7rem 1rem;
          border-radius: 12px;
          border: 1px solid #cbd5e1;
          font-size: 0.9rem;
          transition: all 0.2s;
          background: white;
          width: 100%;
        }
        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 3px rgba(26, 77, 140, 0.1);
        }
        .field-hint {
          font-size: 0.7rem;
          color: #94a3b8;
          margin-top: 0.2rem;
        }

        /* Category select with custom chevron */
        .select-wrapper {
          position: relative;
        }
        .select-wrapper select {
          appearance: none;
          padding-right: 2.5rem;
          cursor: pointer;
        }
        .select-chevron {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .category-loading {
          padding: 0.7rem 1rem;
          background: #f1f5f9;
          border-radius: 12px;
          color: #64748b;
          font-size: 0.85rem;
        }
        .category-empty {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.5rem 0;
        }
        .category-empty span {
          color: #94a3b8;
          font-size: 0.85rem;
        }
        .create-category-link {
          background: none;
          border: none;
          color: #1A4D8C;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
        }
        .create-category-link:hover {
          color: #0e3a6b;
        }

        /* Image upload */
        .image-upload-area {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .upload-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #ebf2fc;
          border: 1.5px dashed #1A4D8C;
          border-radius: 12px;
          padding: 0.6rem 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: #1A4D8C;
          cursor: pointer;
          transition: all 0.2s;
          width: fit-content;
        }
        .upload-btn:hover {
          background: #dce8f5;
          border-style: solid;
        }
        .image-preview {
          position: relative;
          width: 100px;
          height: 100px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }
        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .remove-image {
          position: absolute;
          top: 4px;
          right: 4px;
          background: rgba(0,0,0,0.6);
          color: white;
          border: none;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 12px;
        }

        /* Buttons */
        .form-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          margin-top: 0.5rem;
        }
        .btn-cancel {
          padding: 0.6rem 1.2rem;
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

        /* Responsive */
        @media (max-width: 640px) {
          .add-product-modal .modal-container {
            max-width: 95vw;
            border-radius: 20px;
          }
          .modal-header,
          .modal-content {
            padding-left: 1.2rem;
            padding-right: 1.2rem;
          }
          .form-row {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .upload-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}