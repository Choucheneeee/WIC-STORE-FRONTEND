// components/store/AddProductModal/AddProductModal.tsx
'use client';

import { useState, useRef } from 'react';
import { X, Upload, RefreshCw, Image as ImageIcon } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onProductAdded?: () => void; // optional callback to refresh list if needed
}


export default function AddProductModal({ isOpen, onClose, storeId, onProductAdded }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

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
      formData.append('name', name);
      formData.append('price', price);
      formData.append('stock', stock);
      formData.append('storeId', storeId);
      if (imageFile) formData.append('image', imageFile);


      const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://node_app:9876';

      const res = await fetch(`${BACKEND_URL}/api/product/${storeId}/products`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,   //  send FormData, not JSON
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
              <p className="field-hint">Formats acceptéssssssss: JPG, PNG, GIF (max 5MB)</p>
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
/* Add Product Modal specific styles */
.add-product-modal .modal-container {
  max-width: 650px;
  width: 90vw;
  height: auto;
  max-height: 85vh;
}

.add-product-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.image-upload-area {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--primary-pale);
  border: 1.5px dashed var(--primary);
  border-radius: 12px;
  padding: 0.6rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary);
  cursor: pointer;
  transition: all 0.2s;
  width: fit-content;
}

.upload-btn:hover {
  background: var(--primary-tint);
  border-style: solid;
}

.image-preview {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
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

.field-hint {
  font-size: 0.7rem;
  color: var(--text-lt);
  margin-top: 0.25rem;
}

.spin {
  animation: spin 0.8s linear infinite;
  margin-right: 0.4rem;
}

`}</style>
    </div>
    
  );
}


