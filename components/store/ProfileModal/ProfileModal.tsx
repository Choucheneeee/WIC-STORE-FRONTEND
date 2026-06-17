'use client';
import { useState, useEffect } from 'react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

// Helper: extract all string values (non‑image, non‑URL) from an object
function extractTextFields(obj: any, prefix = ''): Record<string, string> {
  let result: Record<string, string> = {};
  if (!obj || typeof obj !== 'object') return result;

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      // Skip strings that look like URLs, file paths, or contain only numbers
      const isImageOrUrl = value.startsWith('http') || value.startsWith('/demo/') || value.startsWith('/uploads/');
      const isNumeric = /^[\d.]+$/.test(value);
      const isSingleNumber = !isNaN(Number(value)) && value.trim() !== '';
      if (!isImageOrUrl && !isNumeric && !isSingleNumber && value.length > 0) {
        result[path] = value;
      }
    } else if (typeof value === 'object') {
      // Skip arrays with objects that likely contain product data – but still go inside
      if (Array.isArray(value)) {
        // Only descend into arrays if they contain objects, but avoid array indices in paths
        // For simplicity, we'll skip arrays that contain primitive values (like tags)
        if (value.length > 0 && typeof value[0] === 'object') {
          // Process each item, but prefix with index (not ideal for editing)
          // Instead, we'll treat the whole array as a single field? Not good.
          // For now, we'll only descend into objects that are not arrays.
          // We'll keep it simple: we only care about top-level text fields.
        }
        // For arrays of primitives (like marquee_items), we could display as textarea
        if (value.every(v => typeof v === 'string')) {
          result[path] = value.join('\n'); // store as newline-separated
        }
        // Otherwise skip
      } else {
        const nested = extractTextFields(value, path);
        result = { ...result, ...nested };
      }
    }
  }
  return result;
}

export default function ProfileModal({ isOpen, onClose, storeId }: ProfileModalProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Basic store info
  const [name, setName] = useState('');
  const [slogan, setSlogan] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ville, setVille] = useState('');

  // Data_config text fields
  const [textFields, setTextFields] = useState<Record<string, string>>({});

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

        setName(storeData.name || '');
        setPhone(storeData.phone || '');
        setAddress(storeData.address || '');
        setVille(storeData.ville || '');
        setSlogan(storeData.content?.slogan || '');

        const dataConfig = tempData.data_config || {};
        // Extract all text fields (skip images, URLs, numbers)
        const fields = extractTextFields(dataConfig);
        setTextFields(fields);

        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    const token = localStorage.getItem('token');

    // Prepare payloads
    const storePayload = { name, slogan, phone, address, ville };
    const dataConfigUpdates: Record<string, string> = {};

    // Collect only fields that have changed
    // For simplicity, send all textFields
    Object.entries(textFields).forEach(([path, value]) => {
      dataConfigUpdates[path] = value;
    });

    try {
      // 1. Update store basic info
      const storeRes = await fetch(`/api/store/${storeId}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(storePayload),
      });
      if (!storeRes.ok) throw new Error('Échec de la mise à jour des infos');

      // 2. Update data_config text fields
      const dataRes = await fetch(`/api/store/${storeId}/data-config`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ updates: dataConfigUpdates }),
      });
      if (!dataRes.ok) throw new Error('Échec de la mise à jour du contenu');

      setSuccess('✅ Modifications enregistrées');
      setTimeout(() => onClose(), 1200);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>✏️ Profil & Contenu</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-content">
          {loading && <div className="status">Chargement…</div>}
          {error && <div className="status error">{error}</div>}
          {success && <div className="status success">{success}</div>}
          {!loading && (
            <div className="form-group">
              <h3>Informations de la boutique</h3>
              <label>Nom de la boutique</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="ex: Café Paris" />
              <label>Slogan</label>
              <input value={slogan} onChange={(e) => setSlogan(e.target.value)} placeholder="ex: Le meilleur café de la ville" />
              <label>Téléphone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+216 71 123 456" />
              <label>Adresse</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="15 Rue de la Liberté, Tunis" />
              <label>Ville</label>
              <input value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Tunis" />

              {Object.keys(textFields).length > 0 && (
                <>
                  <hr className="separator" />
                  <h3>Contenu du site</h3>
                  {Object.entries(textFields).map(([path, value]) => {
                    // Generate a readable label
                    const parts = path.split('.');
                    const label = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' › ');
                    // Use textarea for longer texts
                    const isLong = value.length > 50 || value.includes('\n');
                    return (
                      <div key={path} className="text-field-group">
                        <label>{label}</label>
                        {isLong ? (
                          <textarea
                            value={value}
                            onChange={(e) => setTextFields(prev => ({ ...prev, [path]: e.target.value }))}
                            rows={3}
                          />
                        ) : (
                          <input
                            value={value}
                            onChange={(e) => setTextFields(prev => ({ ...prev, [path]: e.target.value }))}
                          />
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-save" onClick={handleSave} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
        <style jsx>{`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
          }
          .modal-container {
            background-color: white;
            border-radius: 24px;
            width: 90%;
            max-width: 620px;
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            box-shadow: 0 25px 50px rgba(0,0,0,0.3);
            font-family: 'Plus Jakarta Sans', sans-serif;
          }
          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 1.5rem;
            border-bottom: 1px solid #e2e8f0;
          }
          .modal-header h2 {
            margin: 0;
            font-size: 1.25rem;
            font-weight: 700;
            color: #1A4D8C;
          }
          .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #64748b;
            line-height: 1;
          }
          .modal-close:hover {
            color: #1A4D8C;
          }
          .modal-content {
            flex: 1;
            overflow-y: auto;
            padding: 1.5rem;
          }
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .form-group h3 {
            font-size: 1rem;
            font-weight: 700;
            color: #0f172a;
            margin: 0.75rem 0 0.25rem;
          }
          .separator {
            margin: 1rem 0;
            border: none;
            border-top: 1px solid #e2e8f0;
          }
          label {
            font-weight: 600;
            font-size: 0.85rem;
            color: #334155;
            margin-bottom: -0.25rem;
          }
          input, textarea {
            padding: 0.6rem 0.8rem;
            border-radius: 8px;
            border: 1px solid #cbd5e1;
            font-size: 0.9rem;
            width: 100%;
            transition: border 0.2s;
            font-family: inherit;
          }
          textarea {
            resize: vertical;
          }
          input:focus, textarea:focus {
            outline: none;
            border-color: #1A4D8C;
            box-shadow: 0 0 0 2px rgba(26,77,140,0.2);
          }
          .status {
            text-align: center;
            padding: 2rem;
            color: #64748b;
          }
          .status.error {
            color: #e53e3e;
            background: #fff5f5;
            border-radius: 8px;
          }
          .status.success {
            color: #15803d;
            background: #f0fdf4;
            border-radius: 8px;
          }
          .modal-actions {
            display: flex;
            justify-content: flex-end;
            gap: 0.75rem;
            padding: 1rem 1.5rem;
            border-top: 1px solid #e2e8f0;
          }
          .btn-cancel, .btn-save {
            padding: 0.5rem 1rem;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.85rem;
          }
          .btn-cancel {
            background: #f1f5f9;
            border: 1px solid #cbd5e1;
            color: #334155;
          }
          .btn-cancel:hover {
            background: #e2e8f0;
          }
          .btn-save {
            background: #1A4D8C;
            color: white;
          }
          .btn-save:hover {
            background: #143D70;
          }
          .btn-save:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }
          .text-field-group {
            margin-bottom: 0.5rem;
          }
        `}</style>
      </div>
    </div>
  );
}