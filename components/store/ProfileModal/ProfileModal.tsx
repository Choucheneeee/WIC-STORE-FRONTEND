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
      <div className="modal-container" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>✏️ Profil & Infos</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-content">
          {loading && <div>Chargement…</div>}
          {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
          {!loading && (
            <div className="form-group">
              <label>Nom de la boutique</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="ex: Café Paris" />
              <label>Slogan</label>
              <input value={slogan} onChange={e => setSlogan(e.target.value)} placeholder="ex: Le meilleur café de la ville" />
              <label>Téléphone</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+216 71 123 456" />
              <label>Adresse</label>
              <input value={address} onChange={e => setAddress(e.target.value)} placeholder="15 Rue de la Liberté, Tunis" />
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-confirm" onClick={handleSave} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
        <style jsx>{`
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          label {
            font-weight: 600;
            font-size: 0.85rem;
          }
          input {
            padding: 0.5rem;
            border-radius: 8px;
            border: 1px solid #cbd5e1;
            font-size: 0.9rem;
          }
        `}</style>
      </div>
    </div>
  );
}