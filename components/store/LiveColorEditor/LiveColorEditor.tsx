'use client';
import { useState, useEffect } from 'react';
import TemplatePreview from '@/components/store/TemplateModal/TemplatePreview';
import { DesignSettings } from '@/context/DesignContext';

interface LiveColorEditorProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onSave: (design: DesignSettings) => Promise<void>;
}

export default function LiveColorEditor({
  isOpen,
  onClose,
  storeId,
  onSave,
}: LiveColorEditorProps) {
  const [design, setDesign] = useState<DesignSettings | null>(null);
  const [templateId, setTemplateId] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!isOpen) return;
  setLoading(true);
  const token = localStorage.getItem('token');
  fetch(`/api/store/${storeId}/tempstore`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => {
      if (!res.ok) throw new Error('Failed to load store data');
      return res.json();
    })
    .then(data => {
      // Use the actual keys from the response
      setTemplateId(data.templateId);               // ✅ camelCase, not snake_case
      const designFromStore = data.design?.designSettings; // ✅ nested inside "design"
      if (designFromStore) {
        setDesign(designFromStore);
      } else {
        throw new Error('No design configuration found');
      }
      setLoading(false);
    })
    .catch(err => {
      setError(err.message);
      setLoading(false);
    });
}, [isOpen, storeId]);

  const updateColor = (key: keyof DesignSettings['colors'], value: string) => {
    setDesign(prev => prev ? {
      ...prev,
      colors: { ...prev.colors, [key]: value }
    } : null);
  };

  const handleSave = async () => {
    if (!design) return;
    setSaving(true);
    try {
      await onSave(design);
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
        <div className="preview-area">
          {loading && <div className="loading-placeholder">Loading store preview…</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && templateId && design && (
            <TemplatePreview
              templateId={templateId}
              onBack={onClose}
              design={design}
            />
          )}
        </div>
        <div className="color-controls">
          <div className="controls-header">
            <h2>🎨 Personnaliser les couleurs</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="controls-body">
            {design ? (
              <>
                <ColorInput label="Primaire" value={design.colors.primary} onChange={v => updateColor('primary', v)} />
                <ColorInput label="Secondaire" value={design.colors.secondary} onChange={v => updateColor('secondary', v)} />
                <ColorInput label="Fond" value={design.colors.background} onChange={v => updateColor('background', v)} />
                <ColorInput label="Texte" value={design.colors.text} onChange={v => updateColor('text', v)} />
                <ColorInput label="Texte clair" value={design.colors.textLight} onChange={v => updateColor('textLight', v)} />
                <ColorInput label="Bordures" value={design.colors.border} onChange={v => updateColor('border', v)} />
              </>
            ) : (
              <div>Loading colors…</div>
            )}
            {error && <p className="error">{error}</p>}
          </div>
          <div className="controls-footer">
            <button className="btn-cancel" onClick={onClose}>Annuler</button>
            <button className="btn-save" onClick={handleSave} disabled={saving || !design}>
              {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>


      <style jsx>{`
        /* Existing styles – keep them exactly as before */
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
          overflow-y: auto;
          background: var(--background);
        }
        .loading-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: white;
          font-size: 1.2rem;
        }
        .color-controls {
          width: 320px;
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
          padding: 1.5rem;
          overflow-y: auto;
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
        .error {
          color: #e53e3e;
          font-size: 0.8rem;
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="color-input-row">
      <label>{label}</label>
      <input type="color" value={value} onChange={e => onChange(e.target.value)} />
      <input type="text" value={value} onChange={e => onChange(e.target.value)} />
      <style jsx>{`
        .color-input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        label {
          width: 80px;
          font-size: 0.8rem;
        }
        input[type="color"] {
          width: 48px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid #ccc;
        }
        input[type="text"] {
          flex: 1;
          padding: 0.3rem 0.6rem;
          border-radius: 6px;
          border: 1px solid #ccc;
        }
      `}</style>
    </div>
  );
}