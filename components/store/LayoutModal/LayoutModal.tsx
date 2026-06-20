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
  const [dataConfig, setDataConfig] = useState<any>(null); // <-- ADDED
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeReady = useRef(false);

  // Helper to build current json_config with visibility flags
  const getCurrentJsonConfig = () => {
    if (!fullJsonConfig) return null;
    const updatedConfig = JSON.parse(JSON.stringify(fullJsonConfig));
    const homeSections = updatedConfig.pages.home.sections;
    sectionsWithEnabled.forEach((section, idx) => {
      if (homeSections[idx]) {
        homeSections[idx].visible = section.enabled;
      }
    });
    return updatedConfig;
  };

  // Send design, layout and data to iframe (if ready)
  const sendToIframe = () => {
    if (!iframeRef.current?.contentWindow) return;
    if (design) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DESIGN', design }, '*');
    }
    const currentConfig = getCurrentJsonConfig();
    if (currentConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_LAYOUT', jsonConfig: currentConfig }, '*');
    }
    if (dataConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DATA', data: dataConfig }, '*');
    }
  };

  // Listen for PREVIEW_READY from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'PREVIEW_READY' && iframeRef.current?.contentWindow) {
        iframeReady.current = true;
        sendToIframe();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [design, sectionsWithEnabled, fullJsonConfig, dataConfig]); // added dataConfig

  // Send when iframe loads
  useEffect(() => {
    if (!iframeRef.current) return;
    const iframe = iframeRef.current;
    const handleLoad = () => sendToIframe();
    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, [design, sectionsWithEnabled, fullJsonConfig, dataConfig]); // added dataConfig

  // Send layout whenever sections change (live preview)
  useEffect(() => {
    if (iframeReady.current && iframeRef.current?.contentWindow) {
      const currentConfig = getCurrentJsonConfig();
      if (currentConfig) {
        iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_LAYOUT', jsonConfig: currentConfig }, '*');
      }
    }
  }, [sectionsWithEnabled]);

  // Fetch store data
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
        setDesign(data.design?.designSettings || null);
        setDataConfig(data.data_config || null); // <-- ADDED
        const homeSections = data.json_config?.pages?.home?.sections || [];
        setFullJsonConfig(data.json_config);
        setSectionsWithEnabled(homeSections.map((s: any) => ({
          ...s,
          enabled: s.visible !== false,
        })));
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || err);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  // When design becomes available after iframe ready, resend
  useEffect(() => {
    if (design && iframeReady.current && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DESIGN', design }, '*');
    }
  }, [design]);

  // When dataConfig becomes available, resend it
  useEffect(() => {
    if (dataConfig && iframeReady.current && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DATA', data: dataConfig }, '*');
    }
  }, [dataConfig]);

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
    <div className="layout-editor-overlay">
      <div className="layout-editor-container">
        <div className="preview-area">
          {loading && <div className="loading-placeholder">Chargement de la prévisualisation…</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && !templateId && (
            <div className="error-message">Aucun template trouvé pour cette boutique.</div>
          )}
          {!loading && !error && templateId && (
            <iframe
              ref={iframeRef}
              src={`/preview/isolated/${templateId}`}
              style={{ width: '100%', height: '100%', border: 'none' }}
              title="Aperçu du template"
            />
          )}
        </div>

        <div className="layout-controls">
          <div className="controls-header">
            <h2>📐 Mise en page</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="controls-body">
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
          <div className="controls-footer">
            <button className="btn-cancel" onClick={onClose}>Annuler</button>
            <button className="btn-save" onClick={handleSave} disabled={saving || loading}>
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .layout-editor-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: #0a0a0a;
          display: flex;
          flex-direction: column;
        }
        .layout-editor-container {
          display: flex;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .preview-area {
          flex: 1;
          overflow: hidden;
          background: #fff;
        }
        .loading-placeholder, .error-message {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: white;
          font-size: 1.2rem;
          background: #0a0a0a;
        }
        .layout-controls {
          width: 480px;
          background: white;
          border-left: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          box-shadow: -2px 0 15px rgba(0,0,0,0.1);
        }
        .controls-header {
          padding: 1rem;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .controls-header h2 {
          font-size: 1.2rem;
          margin: 0;
        }
        .close-btn {
          background: none;
          border: none;
          font-size: 1.8rem;
          cursor: pointer;
          line-height: 1;
        }
        .controls-body {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }
        .controls-footer {
          padding: 1rem;
          border-top: 1px solid #e2e8f0;
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
        }
        .btn-cancel, .btn-save {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
        }
        .btn-cancel {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
        }
        .btn-save {
          background: #1A4D8C;
          color: white;
        }
        .btn-save:disabled {
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
}