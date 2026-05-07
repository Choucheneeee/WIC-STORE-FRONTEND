'use client';
import { useState, useEffect, useRef } from 'react';

interface LayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onSave: (newJsonConfig: any) => Promise<void>;
}

export default function LayoutModal({ isOpen, onClose, storeId, onSave }: LayoutModalProps) {
  const [fullJsonConfig, setFullJsonConfig] = useState<any>(null);
  const [sectionsWithEnabled, setSectionsWithEnabled] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [templateId, setTemplateId] = useState<string>('');
  const [design, setDesign] = useState<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Fetch current tempstore data
  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch(`/api/store/${storeId}/tempstore`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.ok ? res.json() : Promise.reject('Failed to load layout'))
      .then(data => {
        setTemplateId(data.templateId);
        setDesign(data.design?.designSettings);
        const homeSections = data.json_config?.pages?.home?.sections || [];
        setFullJsonConfig(data.json_config);
        // Add `enabled: true` to each section
        setSectionsWithEnabled(homeSections.map((s: any) => ({ ...s, enabled: true })));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || err);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  // Build the current json_config from enabled sections
  const getCurrentJsonConfig = () => {
    if (!fullJsonConfig) return null;
    const enabledSections = sectionsWithEnabled.filter(s => s.enabled);
    return {
      ...fullJsonConfig,
      pages: {
        ...fullJsonConfig.pages,
        home: {
          ...fullJsonConfig.pages.home,
          sections: enabledSections,
        },
      },
    };
  };

  // Send json_config to iframe whenever sections change
  useEffect(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow || !fullJsonConfig) return;
    const currentConfig = getCurrentJsonConfig();
    if (currentConfig) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'UPDATE_LAYOUT', jsonConfig: currentConfig },
        '*'
      );
    }
  }, [sectionsWithEnabled, fullJsonConfig]);

  const toggleSection = (index: number) => {
    setSectionsWithEnabled(prev =>
      prev.map((s, i) => (i === index ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleSave = async () => {
    if (!fullJsonConfig) return;
    setSaving(true);
    try {
      const newJsonConfig = getCurrentJsonConfig();
      if (newJsonConfig) {
        await onSave(newJsonConfig);
        onClose();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '90vw', width: '1200px' }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📐 Mise en page</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-content" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
          {/* Left side: live preview */}
          <div style={{ flex: 2, height: '70vh', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
            {loading && <div style={{ padding: '2rem', textAlign: 'center' }}>Chargement…</div>}
            {!loading && templateId && (
              <iframe
                ref={iframeRef}
                src={`/preview/isolated/${templateId}`}
                style={{ width: '100%', height: '100%', border: 'none' }}
                title="Aperçu du template"
              />
            )}
          </div>

          {/* Right side: section toggles */}
          <div style={{ flex: 1, maxHeight: '70vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {loading && <div>Chargement des sections…</div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {!loading && !error && (
              <div>
                <p style={{ marginBottom: '1rem', fontWeight: 500 }}>
                  Activer / désactiver les sections :
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {sectionsWithEnabled.map((section, idx) => (
                    <label
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        cursor: 'pointer',
                        padding: '0.25rem 0',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={section.enabled}
                        onChange={() => toggleSection(idx)}
                      />
                      <span style={{ fontWeight: 500 }}>{section.type}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {section.props.title || section.props.subtitle || section.props.phone || 'Section'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-confirm" onClick={handleSave} disabled={saving || loading}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
}