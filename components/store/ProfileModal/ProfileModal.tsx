'use client';
import { useState, useEffect } from 'react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export default function ProfileModal({ isOpen, onClose, storeId }: ProfileModalProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [slogan, setSlogan] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const token = localStorage.getItem('token');
    fetch(`/api/store/${storeId}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        setName(data.name || '');
        setSlogan(data.content?.slogan || '');
        setPhone(data.phone || '');
        setAddress(data.address || '');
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
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/store/${storeId}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, slogan, phone, address }),
      });
      if (!res.ok) throw new Error('Erreur lors de la mise à jour');
      alert('Profil mis à jour avec succès');
      onClose();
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
          <h2>✏️ Profil & Infos</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-content">
          {loading && <div className="status">Chargement…</div>}
          {error && <div className="status error">{error}</div>}
          {!loading && (
            <div className="form-group">
              <label>Nom de la boutique</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex: Café Paris"
              />
              <label>Slogan</label>
              <input
                value={slogan}
                onChange={(e) => setSlogan(e.target.value)}
                placeholder="ex: Le meilleur café de la ville"
              />
              <label>Téléphone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+216 71 123 456"
              />
              <label>Adresse</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="15 Rue de la Liberté, Tunis"
              />
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-save" onClick={handleSave} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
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
          max-width: 520px;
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
        label {
          font-weight: 600;
          font-size: 0.85rem;
          color: #334155;
          margin-bottom: -0.25rem;
        }
        input {
          padding: 0.6rem 0.8rem;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 0.9rem;
          width: 100%;
          transition: border 0.2s;
        }
        input:focus {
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
      `}</style>
    </div>
  );
}