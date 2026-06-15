'use client';
import { useState, useEffect } from 'react';

interface StoreSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  mode: 'profile' | 'logo' | 'hours' | 'social' | 'location';
}

export default function StoreSettingsModal({ isOpen, onClose, storeId, mode }: StoreSettingsModalProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [storeData, setStoreData] = useState<any>(null);
  const [content, setContent] = useState<any>({});

  // Form state
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [ville, setVille] = useState('');
  const [description, setDescription] = useState('');
  const [slogan, setSlogan] = useState('');
  const [heroImage, setHeroImage] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [openingHours, setOpeningHours] = useState({
    monday: '09:00-18:00',
    tuesday: '09:00-18:00',
    wednesday: '09:00-18:00',
    thursday: '09:00-18:00',
    friday: '09:00-18:00',
    saturday: '10:00-16:00',
    sunday: 'Fermé',
  });
  const [socialLinks, setSocialLinks] = useState({
    instagram: '',
    facebook: '',
    tiktok: '',
    twitter: '',
  });
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  // Fetch store data
  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch(`/api/store/${storeId}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        setStoreData(data);
        setName(data.name || '');
        setAddress(data.address || '');
        setPhone(data.phone || '');
        setVille(data.ville || '');
        setDescription(data.description || '');
        setLatitude(data.latitude?.toString() || '');
        setLongitude(data.longitude?.toString() || '');
        const c = data.content || {};
        setContent(c);
        setSlogan(c.slogan || '');
        setHeroImage(c.hero_image || '');
        setCoverImage(c.cover_image || '');
        if (c.opening_hours) setOpeningHours(c.opening_hours);
        if (c.social_links) setSocialLinks(c.social_links);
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
    let payload: any = {};

    switch (mode) {
      case 'profile':
        payload = { name, address, phone, ville, description, slogan };
        break;
      case 'logo':
        payload = { hero_image: heroImage, cover_image: coverImage };
        break;
      case 'hours':
        payload = { opening_hours: openingHours };
        break;
      case 'social':
        payload = { social_links: socialLinks };
        break;
      case 'location':
        payload = { latitude, longitude };
        break;
    }

    try {
      const res = await fetch(`/api/store/${storeId}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Erreur lors de la mise à jour');
      alert('Paramètres mis à jour avec succès');
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const renderForm = () => {
    switch (mode) {
      case 'profile':
        return (
          <div className="form-group">
            <label>Nom de la boutique</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Nom" />
            <label>Slogan</label>
            <input value={slogan} onChange={e => setSlogan(e.target.value)} placeholder="Slogan" />
            <label>Téléphone</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Téléphone" />
            <label>Adresse</label>
            <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Adresse" />
            <label>Ville</label>
            <input value={ville} onChange={e => setVille(e.target.value)} placeholder="Ville" />
            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" rows={4} />
          </div>
        );
      case 'logo':
        return (
          <div className="form-group">
            <label>Image principale (Hero)</label>
            <input value={heroImage} onChange={e => setHeroImage(e.target.value)} placeholder="URL de l'image" />
            {heroImage && <img src={heroImage} style={{ maxWidth: '100%', maxHeight: '200px', marginTop: '8px' }} alt="hero" />}
            <label>Photo de couverture (Cover)</label>
            <input value={coverImage} onChange={e => setCoverImage(e.target.value)} placeholder="URL de l'image" />
            {coverImage && <img src={coverImage} style={{ maxWidth: '100%', maxHeight: '200px', marginTop: '8px' }} alt="cover" />}
          </div>
        );
      case 'hours':
            return (
                <div className="form-group">
                {(Object.keys(openingHours) as Array<keyof typeof openingHours>).map((day) => (
                    <div key={day}>
                    <label style={{ textTransform: 'capitalize' }}>{day}</label>
                    <input
                        value={openingHours[day]}
                        onChange={(e) => setOpeningHours({ ...openingHours, [day]: e.target.value })}
                        placeholder="ex: 09:00-18:00 ou Fermé"
                    />
                    </div>
                ))}
                </div>
            );
      case 'social':
        return (
          <div className="form-group">
            <label>Instagram</label>
            <input value={socialLinks.instagram} onChange={e => setSocialLinks({ ...socialLinks, instagram: e.target.value })} placeholder="https://instagram.com/..." />
            <label>Facebook</label>
            <input value={socialLinks.facebook} onChange={e => setSocialLinks({ ...socialLinks, facebook: e.target.value })} placeholder="https://facebook.com/..." />
            <label>TikTok</label>
            <input value={socialLinks.tiktok} onChange={e => setSocialLinks({ ...socialLinks, tiktok: e.target.value })} placeholder="https://tiktok.com/..." />
            <label>Twitter / X</label>
            <input value={socialLinks.twitter} onChange={e => setSocialLinks({ ...socialLinks, twitter: e.target.value })} placeholder="https://twitter.com/..." />
          </div>
        );
      case 'location':
        return (
          <div className="form-group">
            <label>Latitude</label>
            <input value={latitude} onChange={e => setLatitude(e.target.value)} placeholder="ex: 36.8065" />
            <label>Longitude</label>
            <input value={longitude} onChange={e => setLongitude(e.target.value)} placeholder="ex: 10.1815" />
            <p className="hint">Vous pouvez utiliser <a href="https://www.google.com/maps" target="_blank">Google Maps</a> pour trouver les coordonnées.</p>
          </div>
        );
    }
  };

  const title = {
    profile: '✏️ Profil & Infos',
    logo: '🖼️ Logo & Visuels',
    hours: '🕐 Horaires',
    social: '🔗 Réseaux Sociaux',
    location: '📍 Localisation',
  }[mode];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-content">
          {loading && <div>Chargement…</div>}
          {error && <div className="error-message" style={{ color: 'red' }}>{error}</div>}
          {!loading && renderForm()}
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
            gap: 0.75rem;
          }
          label {
            font-weight: 600;
            font-size: 0.85rem;
            margin-top: 0.5rem;
          }
          input, textarea {
            padding: 0.5rem;
            border-radius: 8px;
            border: 1px solid #cbd5e1;
            font-size: 0.9rem;
          }
          .hint {
            font-size: 0.75rem;
            color: #64748b;
            margin-top: 0.5rem;
          }
        `}</style>
      </div>
    </div>
  );
}