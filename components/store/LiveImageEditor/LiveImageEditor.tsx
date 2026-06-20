'use client';
import { useState, useEffect } from 'react';

interface LiveImageEditorProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onSave: () => void; // refresh parent
}

type ImageField = {
  path: string;
  currentUrl: string;
  newUrl?: string;
};

export default function LiveImageEditor({ isOpen, onClose, storeId, onSave }: LiveImageEditorProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [images, setImages] = useState<ImageField[]>([]);
  const [uploading, setUploading] = useState<Record<string, boolean>>({});

  // Recursive function to extract all image fields, excluding product images
  const extractImageFields = (obj: any, pathPrefix = ''): ImageField[] => {
    let results: ImageField[] = [];
    if (!obj || typeof obj !== 'object') return results;

    // Skip product images (exclude paths containing 'products' or 'items')
    if (pathPrefix.includes('products') || pathPrefix.includes('items')) {
      return results;
    }

    if (Array.isArray(obj)) {
      obj.forEach((item, idx) => {
        results.push(...extractImageFields(item, `${pathPrefix}[${idx}]`));
      });
    } else {
      for (const [key, value] of Object.entries(obj)) {
        const newPath = pathPrefix ? `${pathPrefix}.${key}` : key;
        if (key === 'image' && typeof value === 'string') {
          const isImage = value.match(/\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)/i) ||
                          value.startsWith('/demo/') ||
                          value.startsWith('/uploads/') ||
                          value.startsWith('http');
          if (isImage) {
            results.push({ path: newPath, currentUrl: value });
          }
        } else if (typeof value === 'object') {
          results.push(...extractImageFields(value, newPath));
        }
      }
    }
    return results;
  };

  // Fetch store and tempstore data
  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    Promise.all([
      fetch(`/api/store/${storeId}`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`/api/store/${storeId}/tempstore`, { headers: { Authorization: `Bearer ${token}` } })
    ])
      .then(async ([storeRes, tempRes]) => {
        const storeData = await storeRes.json();
        const tempData = await tempRes.json();

        // Extract logo from store content
        const logoFromStore = storeData.content?.logo || storeData.content?.logo_url || '';

        // Extract all image fields from data_config
        const dataConfig = tempData.data_config || {};
        const imageFields = extractImageFields(dataConfig);

        // ALWAYS add a logo entry (even if empty) so the user can upload one
        const logoEntry: ImageField = {
          path: 'logo',
          currentUrl: logoFromStore,
        };
        // Replace if already exists, otherwise insert at top
        const existingIndex = imageFields.findIndex(img => img.path === 'logo');
        if (existingIndex >= 0) {
          imageFields[existingIndex] = logoEntry;
        } else {
          imageFields.unshift(logoEntry);
        }

        setImages(imageFields);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch error:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  const uploadImage = async (file: File, path: string) => {
    setUploading((prev) => ({ ...prev, [path]: true }));
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        setImages((prev) =>
          prev.map((img) =>
            img.path === path ? { ...img, newUrl: data.url } : img
          )
        );
      } else {
        throw new Error('Upload failed');
      }
    } catch (err) {
      setError("Erreur lors de l'upload");
    } finally {
      setUploading((prev) => ({ ...prev, [path]: false }));
    }
  };

  const resetImage = (path: string) => {
    setImages((prev) =>
      prev.map((img) =>
        img.path === path ? { ...img, newUrl: undefined } : img
      )
    );
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    const token = localStorage.getItem('token');

    let logoUpdate: string | null = null;
    const imageUpdates: Record<string, string> = {};

    images.forEach((img) => {
      if (img.newUrl) {
        if (img.path === 'logo') {
          logoUpdate = img.newUrl;
        } else {
          imageUpdates[img.path] = img.newUrl;
        }
      }
    });

    try {
      // 1. Update logo via /settings endpoint (updates store.content.logo)
      if (logoUpdate) {
        const res = await fetch(`/api/store/${storeId}/settings`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ logo: logoUpdate }),
        });
        if (!res.ok) throw new Error('Failed to update logo');
      }

      // 2. Update other images via /tempstore/images endpoint
      if (Object.keys(imageUpdates).length > 0) {
        const res = await fetch(`/api/store/${storeId}/tempstore/images`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ imageUpdates }),
        });
        if (!res.ok) throw new Error('Failed to update images');
      }

      onSave();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const displayedUrl = (img: ImageField) => img.newUrl || img.currentUrl;

  return (
    <div className="image-editor-overlay">
      <div className="image-editor-container">
        <div className="preview-area">
          {loading && <div className="loading-placeholder">Chargement des images…</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && (
            <div className="images-grid">
              {images.length === 0 ? (
                <div>Aucune image trouvée dans ce template.</div>
              ) : (
                images.map((img) => (
                  <div key={img.path} className="image-card">
                    <div className="image-preview">
                      {displayedUrl(img) ? (
                        <img src={displayedUrl(img)} alt={img.path} />
                      ) : (
                        <div className="no-image-placeholder">Aucune image</div>
                      )}
                      {img.newUrl && <div className="badge">Nouveau</div>}
                    </div>
                    <div className="image-info">
                      <code className="path">{img.path === 'logo' ? '🏷️ Logo' : img.path}</code>
                      <div className="actions">
                        <input
                          type="file"
                          accept="image/*"
                          id={`upload-${img.path}`}
                          style={{ display: 'none' }}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) uploadImage(file, img.path);
                          }}
                        />
                        <button
                          className="upload-btn"
                          onClick={() => document.getElementById(`upload-${img.path}`)?.click()}
                          disabled={uploading[img.path]}
                        >
                          {uploading[img.path] ? 'Upload...' : 'Changer'}
                        </button>
                        {img.newUrl && (
                          <button className="reset-btn" onClick={() => resetImage(img.path)}>
                            Réinitialiser
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <div className="controls-footer">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-save" onClick={handleSave} disabled={saving || loading}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .image-editor-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: #0a0a0a;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .image-editor-container {
          background: white;
          border-radius: 24px;
          width: 90vw;
          max-width: 1200px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
        }
        .preview-area {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
        }
        .images-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .image-card {
          background: #f8fafc;
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.2s;
        }
        .image-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }
        .image-preview {
          position: relative;
          background: #eef2f6;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 200px;
          padding: 0.5rem;
        }
        .image-preview img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .no-image-placeholder {
          color: #94a3b8;
          font-size: 0.8rem;
        }
        .badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background: #10B981;
          color: white;
          padding: 2px 8px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 600;
        }
        .image-info {
          padding: 1rem;
        }
        .path {
          font-size: 0.7rem;
          color: #64748b;
          word-break: break-all;
          display: block;
          margin-bottom: 0.75rem;
        }
        .actions {
          display: flex;
          gap: 0.5rem;
        }
        .upload-btn,
        .reset-btn {
          padding: 0.4rem 0.8rem;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          border: none;
        }
        .upload-btn {
          background: #e2e8f0;
          color: #1e293b;
        }
        .upload-btn:hover {
          background: #cbd5e1;
        }
        .reset-btn {
          background: #fee2e2;
          color: #b91c1c;
        }
        .reset-btn:hover {
          background: #fecaca;
        }
        .controls-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
        }
        .btn-cancel,
        .btn-save {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-cancel {
          background: white;
          border: 1px solid #cbd5e1;
        }
        .btn-save {
          background: #1A4D8C;
          color: white;
        }
        .btn-save:disabled {
          opacity: 0.6;
        }
        .loading-placeholder,
        .error-message {
          text-align: center;
          padding: 2rem;
          color: #64748b;
        }
      `}</style>
    </div>
  );
}