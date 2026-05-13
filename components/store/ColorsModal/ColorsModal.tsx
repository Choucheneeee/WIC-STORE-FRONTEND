'use client';
import { DesignSettings } from '@/context/DesignContext';
import { useState, useEffect } from 'react';

interface ColorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  currentDesign: DesignSettings | null;
  onSave: (newDesign: DesignSettings) => Promise<void>;
}

export default function ColorsModal({ isOpen, onClose, storeId, currentDesign, onSave }: ColorsModalProps) {
  const [design, setDesign] = useState<DesignSettings | null>(currentDesign);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentDesign) setDesign(currentDesign);
  }, [currentDesign]);

  if (!isOpen || !design) return null;

  const updateColor = (key: keyof DesignSettings['colors'], value: string) => {
    setDesign({
      ...design,
      colors: { ...design.colors, [key]: value },
    });
  };

  const handleSave = async () => {
    if (!design) return;
    setSaving(true);
    setError('');
    try {
      await onSave(design);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save colors');
    } finally {
      setSaving(false);
    }
  };

  // Live preview styles based on current design
  const previewStyle = {
    '--primary': design.colors.primary,
    '--secondary': design.colors.secondary,
    '--background': design.colors.background,
    '--text': design.colors.text,
    '--textLight': design.colors.textLight,
    '--border': design.colors.border,
  } as React.CSSProperties;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '900px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🎨 Personnaliser les couleurs</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-content" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {/* Color Pickers */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Palette</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <ColorInput label="Primaire" value={design.colors.primary} onChange={(v) => updateColor('primary', v)} />
              <ColorInput label="Secondaire" value={design.colors.secondary} onChange={(v) => updateColor('secondary', v)} />
              <ColorInput label="Fond" value={design.colors.background} onChange={(v) => updateColor('background', v)} />
              <ColorInput label="Texte" value={design.colors.text} onChange={(v) => updateColor('text', v)} />
              <ColorInput label="Texte clair" value={design.colors.textLight} onChange={(v) => updateColor('textLight', v)} />
              <ColorInput label="Bordures" value={design.colors.border} onChange={(v) => updateColor('border', v)} />
            </div>
            {error && <p style={{ color: '#e53e3e', fontSize: '0.8rem', marginTop: '1rem' }}>{error}</p>}
          </div>

          {/* Live Preview Block */}
          <div style={{ flex: 1, minWidth: '260px', background: design.colors.background, borderRadius: '12px', padding: '1rem', border: `1px solid ${design.colors.border}` }}>
            <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: design.colors.text }}>Aperçu live</h3>
            <div style={previewStyle} className="color-preview-demo">
              <div style={{ backgroundColor: 'var(--primary)', color: '#fff', padding: '0.5rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
                Primary background
              </div>
              <div style={{ backgroundColor: 'var(--secondary)', color: 'var(--text)', padding: '0.5rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
                Secondary background
              </div>
              <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Primary text</div>
              <div style={{ color: 'var(--text)' }}>Body text sample</div>
              <div style={{ color: 'var(--textLight)', fontSize: '0.8rem' }}>Light text sample</div>
              <button style={{ background: 'var(--primary)', border: 'none', color: '#fff', padding: '6px 12px', borderRadius: '20px', marginTop: '0.5rem' }}>
                Bouton test
              </button>
              <div style={{ border: `1px solid var(--border)`, marginTop: '0.5rem', padding: '0.3rem' }}>Border example</div>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-confirm" onClick={handleSave} disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{ width: '80px', fontSize: '0.8rem' }}>{label}</div>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '48px', height: '36px', border: '1px solid #ccc', borderRadius: '8px', cursor: 'pointer' }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ flex: 1, padding: '0.3rem 0.6rem', fontSize: '0.8rem', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>
  );
}