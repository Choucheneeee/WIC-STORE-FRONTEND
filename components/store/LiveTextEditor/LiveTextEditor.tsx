'use client';
import { useState, useEffect, useRef } from 'react';

interface LiveTextEditorProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onSave: () => void;
}

// Helper: extract all string values (non‑image, non‑URL) from an object
function extractTextFields(obj: any, prefix = ''): Record<string, string> {
  let result: Record<string, string> = {};
  if (!obj || typeof obj !== 'object') return result;

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      const isImageOrUrl = value.startsWith('http') || value.startsWith('/demo/') || value.startsWith('/uploads/');
      const isNumeric = /^[\d.]+$/.test(value);
      if (!isImageOrUrl && !isNumeric && value.length > 0) {
        result[path] = value;
      }
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      const nested = extractTextFields(value, path);
      result = { ...result, ...nested };
    }
    // skip arrays
  }
  return result;
}

export default function LiveTextEditor({ isOpen, onClose, storeId, onSave }: LiveTextEditorProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [templateId, setTemplateId] = useState<string>('');
  const [jsonConfig, setJsonConfig] = useState<any>(null);
  const [dataConfig, setDataConfig] = useState<any>(null);
  const [textFields, setTextFields] = useState<Record<string, string>>({});
  const [originalData, setOriginalData] = useState<Record<string, string>>({});
  const iframeRef = useRef<HTMLIFrameElement>(null);
    const [sectionMap, setSectionMap] = useState<Record<string, string>>({});

  const sendToIframe = () => {
    if (!iframeRef.current?.contentWindow) return;
    if (jsonConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_LAYOUT', jsonConfig }, '*');
    }
    if (dataConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DATA', data: dataConfig }, '*');
    }
  };

  // Fetch store data (tempstore)
  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch(`/api/store/${storeId}/tempstore`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setTemplateId(data.templateId);
        setJsonConfig(data.json_config);
        const config = data.data_config || {};
        setDataConfig(config);
        const fields = extractTextFields(config);
        setTextFields(fields);
        setOriginalData(fields);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  // Send layout & data when they change
  useEffect(() => {
    sendToIframe();
  }, [jsonConfig, dataConfig]);

  // Listen for PREVIEW_READY from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'PREVIEW_READY' && iframeRef.current?.contentWindow) {
        sendToIframe();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [jsonConfig, dataConfig]);

  // Send on iframe load
  useEffect(() => {


    if (!iframeRef.current) return;
    const iframe = iframeRef.current;
    const handleLoad = () => sendToIframe();
    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, [jsonConfig, dataConfig]);
  useEffect(() => {
  if (!jsonConfig || !dataConfig) return;
  const sections = jsonConfig?.pages?.home?.sections || [];
  const map: Record<string, string> = {};
  sections.forEach((section: any) => {
    const props = section.props || {};
    // Look for any value that starts with "{{" and ends with "}}"
    Object.values(props).forEach((value: any) => {
      if (typeof value === 'string') {
        const match = value.match(/\{\{(.*?)\}\}/);
        if (match) {
          const path = match[1].trim();
          const prefix = path.split('.')[0];
          // If we haven't mapped this prefix yet, store the section type
          if (!map[prefix]) {
            map[prefix] = section.type;
          }
        }
      }
    });
  });
  setSectionMap(map);
}, [jsonConfig, dataConfig]);


  const highlightSection = (path: string | null) => {
  if (!iframeRef.current?.contentWindow) return;
  let sectionType = null;
  if (path) {
    const prefix = path.split('.')[0];
    // Use the map to get the actual section type (e.g., "hero" -> "Hero")
    sectionType = sectionMap[prefix] || null;
  }
  iframeRef.current.contentWindow.postMessage(
    { type: 'HIGHLIGHT_SECTION', section: sectionType },
    '*'
  );
  
};
  // Update text field (live preview)
  const updateTextField = (path: string, value: string) => {
    setTextFields(prev => ({ ...prev, [path]: value }));
    const parts = path.split('.');
    let newConfig = { ...dataConfig };
    let target = newConfig;
    for (let i = 0; i < parts.length - 1; i++) {
      const key = parts[i];
      if (!target[key] || typeof target[key] !== 'object') {
        target[key] = {};
      }
      target = target[key];
    }
    target[parts[parts.length - 1]] = value;
    setDataConfig(newConfig);
    // sendToIframe(); // will be triggered by the dataConfig change effect
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    const token = localStorage.getItem('token');

    const updates: Record<string, string> = {};
    Object.keys(textFields).forEach((key) => {
      if (textFields[key] !== originalData[key]) {
        updates[key] = textFields[key];
      }
    });

    if (Object.keys(updates).length === 0) {
      onClose();
      setSaving(false);
      return;
    }

    try {
      const res = await fetch(`/api/store/${storeId}/data-config`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ updates }),
      });
      if (!res.ok) throw new Error('Échec de la mise à jour');
      onSave();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="live-editor-overlay">
      <div className="live-editor-container">
        {/* Preview */}
        <div className="preview-area">
          {loading && <div className="loading-placeholder">Chargement…</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !templateId && <div className="error-message">Aucun template trouvé.</div>}
          {!loading && templateId && (
            <iframe
              ref={iframeRef}
              src={`/preview/isolated/${templateId}`}
              style={{ width: '100%', height: '100%', border: 'none' }}
              title="Aperçu"
            />
          )}
        </div>

        {/* Controls */}
        <div className="controls-panel">
          <div className="controls-header">
            <h2>✏️ Modifier le contenu</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="controls-body">
            {Object.keys(textFields).length === 0 && <p>Aucun texte modifiable trouvé.</p>}
            {Object.entries(textFields).map(([path, value]) => {
              const parts = path.split('.');
              const label = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' › ');
              const isLong = value.length > 50 || value.includes('\n');
              return (
                <div key={path} className="text-field-group">
                  <label>{label}</label>
                  {isLong ? (
                    <textarea
                      value={value}
                      onChange={(e) => updateTextField(path, e.target.value)}
                      rows={3}
                    />
                  ) : (
<input
  value={value}
  onChange={(e) => updateTextField(path, e.target.value)}
  onFocus={() => highlightSection(path)}
  onBlur={() => highlightSection(null)}
/>
                  )}
                </div>
              );
            })}
          </div>
          <div className="controls-footer">
            <button className="btn-cancel" onClick={onClose}>Annuler</button>
            <button className="btn-save" onClick={handleSave} disabled={saving}>
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .live-editor-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: #0a0a0a;
          display: flex;
          flex-direction: column;
        }
        .live-editor-container {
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
        .controls-panel {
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
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .text-field-group {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .text-field-group label {
          font-weight: 600;
          font-size: 0.85rem;
          color: #1e293b;
        }
        .text-field-group input,
        .text-field-group textarea {
          padding: 0.6rem 0.8rem;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 0.9rem;
          font-family: inherit;
          width: 100%;
        }
        .text-field-group input:focus,
        .text-field-group textarea:focus {
          outline: none;
          border-color: #1A4D8C;
          box-shadow: 0 0 0 2px rgba(26,77,140,0.2);
        }
        .text-field-group textarea {
          resize: vertical;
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
          font-weight: 600;
        }
        .btn-cancel {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #334155;
        }
        .btn-save {
          background: #1A4D8C;
          color: white;
        }
        .btn-save:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        @media (max-width: 768px) {
          .controls-panel {
            width: 100%;
            height: 50vh;
          }
          .live-editor-container {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}