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
  const [success, setSuccess] = useState('');
  const [storeData, setStoreData] = useState<any>(null);
  const [content, setContent] = useState<any>({});
  const [uploading, setUploading] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [demoHeroImage, setDemoHeroImage] = useState('');
  const [demoCoverImage, setDemoCoverImage] = useState('');
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [logo, setLogo] = useState('');
  const [demoLogo, setDemoLogo] = useState('');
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
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>({
  instagram: '',
  facebook: '',
  tiktok: '',
  twitter: '',
  youtube: '',
  linkedin: '',
});
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  // Fetch store data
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

      // Store data
      setName(storeData.name || '');
      setAddress(storeData.address || '');
      setPhone(storeData.phone || '');
      setVille(storeData.ville || '');
      setDescription(storeData.description || '');
      setLatitude(storeData.latitude?.toString() || '');
      setLongitude(storeData.longitude?.toString() || '');
      const c = storeData.content || {};
      setSlogan(c.slogan || '');
      setHeroImage(c.hero_image || '');
      setCoverImage(c.cover_image || '');
      if (c.opening_hours) setOpeningHours(c.opening_hours);
      if (c.social_links) setSocialLinks(c.social_links);

      // Demo images from template
      const demo = tempData.data_config || {};
      setDemoHeroImage(demo.hero?.image || '');
      // Try to get a reasonable cover demo (e.g., from editorial or first collection image)
      setDemoCoverImage(demo.editorial?.image || demo.collections?.items?.[0]?.image || '');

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
      setSuccess('✅ Modifications enregistrées');
      setTimeout(() => onClose(), 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const title = {
    profile: '✏️ Profil & Infos',
    logo: '🖼️ Logo & Visuels',
    hours: '🕐 Horaires',
    social: '🔗 Réseaux Sociaux',
    location: '📍 Localisation',
  }[mode];

  const renderForm = () => {
    switch (mode) {
      case 'profile':
        return (
          <div className="ss-form-section">
            <div className="ss-form-grid">
              <div className="ss-field">
                <label><span className="ss-icon">🏪</span> Nom de la boutique</label>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="ex: Café Paris" />
              </div>
              <div className="ss-field">
                <label><span className="ss-icon">📢</span> Slogan</label>
                <input value={slogan} onChange={e => setSlogan(e.target.value)} placeholder="ex: Artisan depuis 1950" />
              </div>
              <div className="ss-field">
                <label><span className="ss-icon">📞</span> Téléphone</label>
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+216 XX XXX XXX" />
              </div>
              <div className="ss-field">
                <label><span className="ss-icon">📍</span> Adresse</label>
                <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Numéro, rue" />
              </div>
              <div className="ss-field">
                <label><span className="ss-icon">🏙️</span> Ville</label>
                <input value={ville} onChange={e => setVille(e.target.value)} placeholder="Tunis, 1002" />
              </div>
              <div className="ss-field ss-field-full">
                <label><span className="ss-icon">📝</span> Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Courte description de votre commerce" rows={4} />
              </div>
            </div>
          </div>
        );
      case 'logo':
  return (
    <div className="ss-form-section">
      <div className="ss-logo-group">
        {/* Hero Image */}
        <div className="ss-image-card">
          <label>🖼️ Image principale (Hero)</label>
          <div className="ss-upload-area">
            <div className="image-preview-container">
              {(heroImage || demoHeroImage) ? (
                <img
                  src={heroImage || demoHeroImage}
                  alt="Hero"
                  className="preview-img"
                />
              ) : (
                <div className="no-image-placeholder">Aucune image</div>
              )}
              {heroImage && (
                <button
                  type="button"
                  onClick={() => setHeroImage('')}
                  className="remove-img"
                >
                  ✖
                </button>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              id="hero-upload"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setUploadingHero(true);
                const formData = new FormData();
                formData.append('file', file);
                try {
                  const res = await fetch('/api/upload', { method: 'POST', body: formData });
                  const data = await res.json();
                  if (data.url) setHeroImage(data.url);
                } catch (err) {
                  setError("Erreur lors de l'upload");
                } finally {
                  setUploadingHero(false);
                }
              }}
            />
            <button
              type="button"
              className="upload-btn"
              onClick={() => document.getElementById('hero-upload')?.click()}
              disabled={uploadingHero}
            >
              {uploadingHero ? 'Upload...' : 'Choisir une image'}
            </button>
          </div>
          <p className="hint">
            {!heroImage && demoHeroImage && 'Image de démo du template. Téléchargez la vôtre pour la remplacer.'}
          </p>
        </div>

        {/* Cover Image */}
        <div className="ss-image-card">
          <label>📸 Photo de couverture (Cover)</label>
          <div className="ss-upload-area">
            <div className="image-preview-container">
              {(coverImage || demoCoverImage) ? (
                <img
                  src={coverImage || demoCoverImage}
                  alt="Cover"
                  className="preview-img"
                />
              ) : (
                <div className="no-image-placeholder">Aucune image</div>
              )}
              {coverImage && (
                <button
                  type="button"
                  onClick={() => setCoverImage('')}
                  className="remove-img"
                >
                  ✖
                </button>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              id="cover-upload"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setUploadingCover(true);
                const formData = new FormData();
                formData.append('file', file);
                try {
                  const res = await fetch('/api/upload', { method: 'POST', body: formData });
                  const data = await res.json();
                  if (data.url) setCoverImage(data.url);
                } catch (err) {
                  setError("Erreur lors de l'upload");
                } finally {
                  setUploadingCover(false);
                }
              }}
            />
            <button
              type="button"
              className="upload-btn"
              onClick={() => document.getElementById('cover-upload')?.click()}
              disabled={uploadingCover}
            >
              {uploadingCover ? 'Upload...' : 'Choisir une image'}
            </button>
          </div>
          <p className="hint">
            {!coverImage && demoCoverImage && 'Image de démo du template. Téléchargez la vôtre pour la remplacer.'}
          </p>
        </div>

        <div className="ss-image-card">
  <label>🏷️ Logo de la boutique</label>
  <div className="ss-upload-area">
    <div className="image-preview-container">
      {(logo || demoLogo) ? (
        <img src={logo || demoLogo} alt="Logo" className="preview-img" />
      ) : (
        <div className="no-image-placeholder">Aucun logo</div>
      )}
      {logo && (
        <button type="button" onClick={() => setLogo('')} className="remove-img">✖</button>
      )}
    </div>
    <input type="file" accept="image/*" style={{ display: 'none' }} id="logo-upload"
      onChange={async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingLogo(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
          const res = await fetch('/api/upload', { method: 'POST', body: formData });
          const data = await res.json();
          if (data.url) setLogo(data.url);
        } catch (err) { setError("Erreur lors de l'upload"); }
        finally { setUploadingLogo(false); }
      }}
    />
    <button type="button" className="upload-btn" onClick={() => document.getElementById('logo-upload')?.click()} disabled={uploadingLogo}>
      {uploadingLogo ? 'Upload...' : 'Choisir un logo'}
    </button>
  </div>
  <p className="hint">{!logo && demoLogo ? 'Logo de démo du template.' : ''}</p>
</div>
      </div>
    </div>
  );
      case 'hours': {
  // Define explicit order: Monday to Sunday
  type DayKey = keyof typeof openingHours;
  const orderedDays: DayKey[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  // French labels
  const dayLabels: Record<DayKey, string> = {
    monday: 'Lundi',
    tuesday: 'Mardi',
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    sunday: 'Dimanche',
  };

  // Helper to get status and times for a given day
  const getDayStatus = (day: DayKey) => {
    const val = openingHours[day] || '';
    const isOpen = val !== 'Closed' && val !== '';
    let start = '09:00', end = '18:00';
    if (isOpen) {
      const parts = val.split('-');
      if (parts.length === 2) {
        start = parts[0].trim();
        end = parts[1].trim();
      }
    }
    return { isOpen, start, end };
  };

  // Update a day's value
  const updateDay = (day: DayKey, isOpen: boolean, start?: string, end?: string) => {
    const newVal = isOpen ? `${start || '09:00'}-${end || '18:00'}` : 'Closed';
    setOpeningHours(prev => ({ ...prev, [day]: newVal }));
  };

  return (
    <div className="ss-form-section">
      <div className="ss-hours-grid">
        {orderedDays.map((day) => {
          const { isOpen, start, end } = getDayStatus(day);
          return (
            <div key={day} className="ss-hour-item">
              <label className="ss-day-label">{dayLabels[day]}</label>
              <div className="ss-hour-controls">
                <label className="ss-toggle-label">
                  <input
                    type="checkbox"
                    checked={isOpen}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      if (checked) {
                        updateDay(day, true, start || '09:00', end || '18:00');
                      } else {
                        updateDay(day, false);
                      }
                    }}
                  />
                  <span>{isOpen ? 'Ouvert' : 'Fermé'}</span>
                </label>
                {isOpen && (
                  <div className="ss-time-range">
                    <input
                      type="time"
                      value={start}
                      onChange={(e) => updateDay(day, true, e.target.value, end)}
                    />
                    <span className="ss-time-separator">—</span>
                    <input
                      type="time"
                      value={end}
                      onChange={(e) => updateDay(day, true, start, e.target.value)}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 
      case 'social': {
  const socialPlatforms = [
    { key: 'instagram', label: 'Instagram', icon: '📸', placeholder: 'https://instagram.com/...' },
    { key: 'facebook', label: 'Facebook', icon: '👥', placeholder: 'https://facebook.com/...' },
    { key: 'tiktok', label: 'TikTok', icon: '🎵', placeholder: 'https://tiktok.com/...' },
    { key: 'twitter', label: 'Twitter / X', icon: '🐦', placeholder: 'https://twitter.com/...' },
    { key: 'youtube', label: 'YouTube', icon: '▶️', placeholder: 'https://youtube.com/...' },
    { key: 'linkedin', label: 'LinkedIn', icon: '🔗', placeholder: 'https://linkedin.com/...' },
  ];

  const togglePlatform = (key: string) => {
    setSocialLinks(prev => ({
      ...prev,
      [key]: prev[key] ? '' : `https://${key}.com/`,
    }));
  };

  return (
    <div className="ss-form-section">
      <div className="ss-social-grid">
        {socialPlatforms.map(({ key, label, icon, placeholder }) => {
          const isEnabled = socialLinks[key] && socialLinks[key].trim() !== '';
          return (
            <div key={key} className="ss-social-item">
              <label className="ss-social-toggle">
                <input
                  type="checkbox"
                  checked={!!isEnabled}  // ✅ fix TypeScript error
                  onChange={() => togglePlatform(key)}
                />
                <span className="ss-social-icon">{icon}</span>
                <span>{label}</span>
              </label>
              {isEnabled && (
                <div className="ss-social-input">
                  <input
                    value={socialLinks[key] || ''}
                    onChange={(e) => setSocialLinks({ ...socialLinks, [key]: e.target.value })}
                    placeholder={placeholder}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

        case 'location':
        return (
          <div className="ss-form-section">
            <div className="ss-coords-grid">
              <div className="ss-field">
                <label><span className="ss-icon">🌐</span> Latitude</label>
                <input type="number" step="any" value={latitude} onChange={e => setLatitude(e.target.value)} placeholder="36.8065" />
              </div>
              <div className="ss-field">
                <label><span className="ss-icon">🌐</span> Longitude</label>
                <input type="number" step="any" value={longitude} onChange={e => setLongitude(e.target.value)} placeholder="10.1815" />
              </div>
            </div>
            <p className="ss-hint">📍 Vous pouvez utiliser <a href="https://www.google.com/maps" target="_blank" rel="noreferrer">Google Maps</a> pour trouver les coordonnées.</p>
          </div>
        );
    }
  };

  return (
    <div className="ss-modal-overlay" onClick={onClose}>
      <div className="ss-modal-container" onClick={e => e.stopPropagation()}>
        <div className="ss-modal-header">
          <h2>{title}</h2>
          <button className="ss-modal-close" onClick={onClose}>×</button>
        </div>
        <div className="ss-modal-content">
          {loading ? (
            <div className="ss-skeleton">
              <div className="ss-skeleton-line"></div>
              <div className="ss-skeleton-line"></div>
              <div className="ss-skeleton-line"></div>
            </div>
          ) : (
            <>
              {error && <div className="ss-toast ss-toast-error">{error}</div>}
              {success && <div className="ss-toast ss-toast-success">{success}</div>}
              {renderForm()}
            </>
          )}
        </div>
        <div className="ss-modal-actions">
          <button className="ss-btn-cancel" onClick={onClose}>Annuler</button>
          <button className="ss-btn-save" onClick={handleSave} disabled={saving || loading}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .ss-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
          backdrop-filter: blur(4px);
        }
        .ss-modal-container {
          background: white;
          border-radius: 32px;
          width: 90%;
          max-width: 760px;
          max-height: 85vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
          font-family: 'Plus Jakarta Sans', sans-serif;
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .ss-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          border-bottom: 1px solid #edf2f7;
          background: #ffffff;
        }
        .ss-modal-header h2 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1A4D8C;
          letter-spacing: -0.3px;
        }
        .ss-modal-close {
          background: none;
          border: none;
          font-size: 2rem;
          cursor: pointer;
          color: #94a3b8;
          transition: all 0.2s;
          line-height: 1;
        }
        .ss-modal-close:hover {
          color: #1A4D8C;
          transform: scale(1.1);
        }
        .ss-modal-content {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
        }
        .ss-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          padding: 1.2rem 2rem;
          border-top: 1px solid #edf2f7;
          background: #fafcff;
        }
        .ss-btn-cancel, .ss-btn-save {
          padding: 0.7rem 1.5rem;
          border-radius: 40px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .ss-btn-cancel {
          background: white;
          border: 1px solid #cbd5e1;
          color: #475569;
        }
        .ss-btn-cancel:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }
        .ss-btn-save {
          background: #1A4D8C;
          border: none;
          color: white;
          box-shadow: 0 2px 6px rgba(26,77,140,0.3);
        }
        .ss-btn-save:hover {
          background: #143D70;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(26,77,140,0.4);
        }
        .ss-btn-save:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        /* Form sections */
        .ss-form-section {
          margin-bottom: 1rem;
        }
        .ss-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem 2rem;
        }
        .ss-field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .ss-field-full {
          grid-column: span 2;
        }
        .ss-field label, .ss-image-card label, .ss-hour-item label {
          font-weight: 600;
          font-size: 0.85rem;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }
        .ss-icon {
          font-size: 1rem;
        }
        .ss-field input, .ss-field textarea, .ss-image-card input, .ss-hour-item input {
          padding: 0.8rem 1rem;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          font-size: 0.9rem;
          transition: all 0.2s;
          background: white;
          width: 100%;
        }
        .ss-field input:focus, .ss-field textarea:focus, .ss-image-card input:focus, .ss-hour-item input:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 3px rgba(26,77,140,0.1);
        }
        /* Logo section */
        .ss-logo-group {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .ss-image-card {
          background: #f8fafc;
          border-radius: 24px;
          padding: 1.5rem;
          transition: box-shadow 0.2s;
        }
          /* Hours – toggle & time inputs */
.ss-hour-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 0.25rem;
}
.ss-toggle-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  cursor: pointer;
}
.ss-toggle-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
.ss-time-range {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.ss-time-range input[type="time"] {
  padding: 0.3rem 0.4rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.8rem;
  width: 100px;
}
.ss-time-separator {
  color: #94a3b8;
  font-weight: 300;
}
        .ss-image-preview {
          position: relative;
          margin-top: 1rem;
          border-radius: 16px;
          overflow: hidden;
          background: #eef2f6;
          display: inline-block;
        }
        .ss-image-preview img {
          max-width: 100%;
          max-height: 200px;
          object-fit: contain;
        }
          .image-preview-container {
  position: relative;
  margin-bottom: 1rem;
  background: #f1f5f9;
  border-radius: 16px;
  overflow: hidden;
  display: inline-block;
  width: 100%;
  text-align: center;
}
.preview-img {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
}
.remove-img {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0,0,0,0.6);
  color: white;
  border: none;
  border-radius: 20px;
  width: 28px;
  height: 28px;
  cursor: pointer;
  font-size: 14px;
}
.no-image-placeholder {
  background: #e2e8f0;
  padding: 2rem;
  text-align: center;
  color: #64748b;
  border-radius: 16px;
}
.hint {
  font-size: 0.7rem;
  color: #64748b;
  margin-top: 0.5rem;
}
        .ss-remove-img {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(0,0,0,0.6);
          color: white;
          border: none;
          border-radius: 20px;
          width: 28px;
          height: 28px;
          cursor: pointer;
          font-size: 14px;
        }
        /* Hours grid */
        .ss-hours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1.2rem;
        }
        .ss-hour-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .ss-day-label {
          text-transform: capitalize;
          font-weight: 600;
          color: #334155;
        }
          .ss-upload-btn {
  background: #f1f5f9;
  border: 1px dashed #94a3b8;
  border-radius: 12px;
  padding: 0.7rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: #1e293b;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
  text-align: center;
}
.ss-upload-btn:hover {
  background: #e2e8f0;
  border-color: #1A4D8C;
}
.ss-upload-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
        /* Social grid */
        .ss-social-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.2rem;
        }
        /* Location */
        .ss-coords-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .ss-hint {
          font-size: 0.75rem;
          color: #64748b;
          margin-top: 1.5rem;
          text-align: center;
          padding-top: 0.5rem;
          border-top: 1px solid #eef2f6;
        }
          .ss-social-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #edf2f7;
}
.ss-social-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  color: #1e293b;
}
.ss-social-toggle input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}
.ss-social-icon {
  font-size: 1.2rem;
}
.ss-social-input {
  margin-left: 2rem;
}
.ss-social-input input {
  width: 100%;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 0.9rem;
}
.ss-social-input input:focus {
  outline: none;
  border-color: #1A4D8C;
  box-shadow: 0 0 0 3px rgba(26,77,140,0.1);
}
        .ss-hint a {
          color: #1A4D8C;
          text-decoration: none;
          font-weight: 500;
        }
        /* Toast messages */
        .ss-toast {
          margin-bottom: 1.5rem;
          padding: 0.9rem 1.2rem;
          border-radius: 16px;
          font-size: 0.85rem;
          text-align: center;
          animation: fadeIn 0.3s ease;
        }
        .ss-toast-error {
          background: #fee2e2;
          color: #b91c1c;
          border-left: 4px solid #b91c1c;
        }
        .ss-toast-success {
          background: #dcfce7;
          color: #15803d;
          border-left: 4px solid #15803d;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        /* Skeleton loading */
        .ss-skeleton {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .ss-skeleton-line {
          height: 3rem;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 14px;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        /* Responsive */
        @media (max-width: 640px) {
          .ss-form-grid {
            grid-template-columns: 1fr;
            gap: 1.2rem;
          }
          .ss-field-full {
            grid-column: span 1;
          }
          .ss-coords-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .ss-modal-container {
            width: 95%;
            max-height: 90vh;
          }
          .ss-modal-header, .ss-modal-content, .ss-modal-actions {
            padding-left: 1.2rem;
            padding-right: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
}