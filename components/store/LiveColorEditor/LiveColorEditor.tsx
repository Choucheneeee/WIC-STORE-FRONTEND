'use client';
import { useState, useEffect, useRef } from 'react';
import { DesignSettings } from '@/context/DesignContext';

interface LiveColorEditorProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  onSave: (design: DesignSettings) => Promise<void>;
}

const FONT_OPTIONS = [
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Poppins', value: "'Poppins', sans-serif" },
  { label: 'Open Sans', value: "'Open Sans', sans-serif" },
  { label: 'Roboto', value: "'Roboto', sans-serif" },
  { label: 'Playfair Display', value: "'Playfair Display', serif" },
  { label: 'Cormorant Garamond', value: "'Cormorant Garamond', serif" },
  { label: 'Montserrat', value: "'Montserrat', sans-serif" },
  { label: 'Lato', value: "'Lato', sans-serif" },
  { label: 'Nunito', value: "'Nunito', sans-serif" },
  { label: 'Merriweather', value: "'Merriweather', serif" },
];

const DEFAULT_DESIGN: DesignSettings = {
  colors: {
    primary: '#1A4D8C',
    secondary: '#FF6B6B',
    background: '#FFFFFF',
    text: '#334155',
    textLight: '#64748B',
    border: '#E2E8F0',
  },
  typography: {
    headingFont: "'Sora', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    baseFontSize: '16px',
    headingWeights: { h1: 700, h2: 600, h3: 600, h4: 500 },
  },
  spacing: {
    containerMaxWidth: '1200px',
    sectionPaddingTop: '80px',
    sectionPaddingBottom: '80px',
    gutter: '24px',
  },
  effects: {
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    borderRadius: '8px',
  },
  buttons: {
    primary: { padding: '12px 28px', textColor: '#FFFFFF', borderRadius: '9999px', backgroundColor: '#1A4D8C' },
    secondary: { padding: '12px 28px', textColor: '#1A4D8C', borderRadius: '9999px', backgroundColor: 'transparent', borderColor: '#1A4D8C' },
    outline: { padding: '12px 28px', textColor: '#1A4D8C', borderRadius: '9999px', backgroundColor: 'transparent', borderColor: '#1A4D8C' },
  },
};

export default function LiveColorEditor({ isOpen, onClose, storeId, onSave }: LiveColorEditorProps) {
  const [design, setDesign] = useState<DesignSettings | null>(null);
  const [jsonConfig, setJsonConfig] = useState<any>(null);
  const [templateId, setTemplateId] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'spacing' | 'effects' | 'buttons'>('colors');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [dataConfig, setDataConfig] = useState<any>(null);
  const controlsBodyRef = useRef<HTMLDivElement>(null);

  const sendToIframe = () => {
    if (!iframeRef.current?.contentWindow) return;
    if (design) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DESIGN', design }, '*');
    }
    if (jsonConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_LAYOUT', jsonConfig }, '*');
    }
    if (dataConfig) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DATA', data: dataConfig }, '*');
    }
    console.log('Sending UPDATE_DATA with:', dataConfig);
  };

  // Auto-scroll/highlight: highlight the whole preview on focus
  useEffect(() => {
    const container = controlsBodyRef.current;
    if (!container) return;

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('input, textarea, select')) {
        iframeRef.current?.contentWindow?.postMessage(
          { type: 'HIGHLIGHT_SECTION', section: '*' },
          '*'
        );
      }
    };

    const handleFocusOut = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('input, textarea, select')) {
        setTimeout(() => {
          iframeRef.current?.contentWindow?.postMessage(
            { type: 'HIGHLIGHT_SECTION', section: null },
            '*'
          );
        }, 100);
      }
    };

    container.addEventListener('focusin', handleFocusIn);
    container.addEventListener('focusout', handleFocusOut);
    return () => {
      container.removeEventListener('focusin', handleFocusIn);
      container.removeEventListener('focusout', handleFocusOut);
    };
  }, [iframeRef]);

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
        setTemplateId(tempData.templateId);
        setJsonConfig(tempData.json_config);

        let dataConfig = tempData.data_config || {};
        const logoFromStore = storeData.content?.logo || storeData.content?.logo_url || '';
        if (logoFromStore && !dataConfig.store?.logo_url) {
          dataConfig = {
            ...dataConfig,
            store: {
              ...(dataConfig.store || {}),
              logo_url: logoFromStore,
            },
          };
        }
        setDataConfig(dataConfig);

        const designFromStore = tempData.design?.designSettings;
        if (designFromStore) {
          setDesign(designFromStore);
        } else {
          setDesign(DEFAULT_DESIGN);
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [isOpen, storeId]);

  // Send data when design or jsonConfig changes
  useEffect(() => {
    sendToIframe();
  }, [design, jsonConfig, dataConfig]);

  // Listen for PREVIEW_READY
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'PREVIEW_READY' && iframeRef.current?.contentWindow) {
        sendToIframe();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [design, jsonConfig, dataConfig]);

  // Send on iframe load
  useEffect(() => {
    if (!iframeRef.current) return;
    const iframe = iframeRef.current;
    const handleLoad = () => sendToIframe();
    iframe.addEventListener('load', handleLoad);
    return () => iframe.removeEventListener('load', handleLoad);
  }, [design, jsonConfig]);

  // Send design on changes
  useEffect(() => {
    if (iframeRef.current?.contentWindow && design) {
      iframeRef.current.contentWindow.postMessage({ type: 'UPDATE_DESIGN', design }, '*');
    }
  }, [design]);

  // UI update helpers
  const showFeedback = (message: string, selector?: string) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 1000);
    if (iframeRef.current?.contentWindow && selector) {
      iframeRef.current.contentWindow.postMessage({ type: 'HIGHLIGHT_ELEMENT', selector }, '*');
    }
  };

  const updateColors = (key: keyof DesignSettings['colors'], value: string) => {
    setDesign(prev => prev ? { ...prev, colors: { ...prev.colors, [key]: value } } : null);
    showFeedback(`Couleur ${key} mise à jour`, `.color-${key}`);
  };

  const updateTypography = (key: keyof DesignSettings['typography'], value: any) => {
    setDesign(prev => prev ? { ...prev, typography: { ...prev.typography, [key]: value } } : null);
    showFeedback(`Typographie ${key} mise à jour`);
  };

  const updateSpacing = (key: keyof DesignSettings['spacing'], value: string) => {
    setDesign(prev => prev ? { ...prev, spacing: { ...prev.spacing, [key]: value } } : null);
    showFeedback(`Espacement ${key} mis à jour`);
  };

  const updateEffects = (key: keyof DesignSettings['effects'], value: string) => {
    setDesign(prev => prev ? { ...prev, effects: { ...prev.effects, [key]: value } } : null);
    showFeedback(`Effet ${key} mis à jour`);
  };

  const updateButton = (buttonType: 'primary' | 'secondary' | 'outline', field: string, value: string) => {
    setDesign(prev => prev ? {
      ...prev,
      buttons: {
        ...prev.buttons,
        [buttonType]: { ...prev.buttons[buttonType], [field]: value }
      }
    } : null);
    showFeedback(`Bouton ${buttonType} - ${field} modifié`, `button.${buttonType}`);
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

  const currentDesign = design || DEFAULT_DESIGN;

  return (
    <div className="live-editor-overlay">
      <div className="live-editor-container">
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

        <div className="design-controls">
          <div className="controls-header">
            <h2>🎨 Personnaliser le design</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="tabs">
            {(['colors', 'typography', 'spacing', 'effects', 'buttons'] as const).map(tab => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'colors' ? 'Couleurs' : tab === 'typography' ? 'Typographie' : tab === 'spacing' ? 'Espacement' : tab === 'effects' ? 'Effets' : 'Boutons'}
              </button>
            ))}
          </div>
          <div className="controls-body" ref={controlsBodyRef}>
            {activeTab === 'colors' && (
              <div className="section">
                <h3>Couleurs</h3>
                <ColorInput label="Primaire" value={currentDesign.colors.primary} onChange={v => updateColors('primary', v)} />
                <ColorInput label="Secondaire" value={currentDesign.colors.secondary} onChange={v => updateColors('secondary', v)} />
                <ColorInput label="Fond" value={currentDesign.colors.background} onChange={v => updateColors('background', v)} />
                <ColorInput label="Texte" value={currentDesign.colors.text} onChange={v => updateColors('text', v)} />
                <ColorInput label="Texte clair" value={currentDesign.colors.textLight} onChange={v => updateColors('textLight', v)} />
                <ColorInput label="Bordures" value={currentDesign.colors.border} onChange={v => updateColors('border', v)} />
              </div>
            )}
            {activeTab === 'typography' && currentDesign.typography && (
              <div className="section">
                <h3>Typographie</h3>
                <SelectInput label="Police des titres" value={currentDesign.typography.headingFont} options={FONT_OPTIONS} onChange={v => updateTypography('headingFont', v)} />
                <SelectInput label="Police du texte" value={currentDesign.typography.bodyFont} options={FONT_OPTIONS} onChange={v => updateTypography('bodyFont', v)} />
                <TextInput label="Taille de base" value={currentDesign.typography.baseFontSize} onChange={v => updateTypography('baseFontSize', v)} placeholder="ex: 16px" />
                <div className="subgroup">
                  <label>Poids des titres</label>
                  {Object.entries(currentDesign.typography.headingWeights).map(([tag, weight]) => (
                    <div key={tag} className="inline-row">
                      <span>{tag.toUpperCase()}</span>
                      <input
                        type="range"
                        min={100}
                        max={900}
                        step={100}
                        value={weight}
                        onChange={e => updateTypography('headingWeights', { ...currentDesign.typography.headingWeights, [tag]: parseInt(e.target.value) })}
                      />
                      <span className="weight-value">{weight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'spacing' && currentDesign.spacing && (
              <div className="section">
                <h3>Espacement</h3>
                <TextInput label="Largeur max" value={currentDesign.spacing.containerMaxWidth} onChange={v => updateSpacing('containerMaxWidth', v)} placeholder="ex: 1200px" />
                <TextInput label="Padding haut section" value={currentDesign.spacing.sectionPaddingTop} onChange={v => updateSpacing('sectionPaddingTop', v)} placeholder="ex: 80px" />
                <TextInput label="Padding bas section" value={currentDesign.spacing.sectionPaddingBottom} onChange={v => updateSpacing('sectionPaddingBottom', v)} placeholder="ex: 80px" />
                <TextInput label="Gouttière (gap)" value={currentDesign.spacing.gutter} onChange={v => updateSpacing('gutter', v)} placeholder="ex: 24px" />
              </div>
            )}
            {activeTab === 'effects' && currentDesign.effects && (
              <div className="section">
                <h3>Effets</h3>
                <SelectInput label="Ombre portée" value={currentDesign.effects.boxShadow} options={[{ label: 'Aucune', value: 'none' }, { label: 'Légère', value: '0 4px 6px -1px rgba(0,0,0,0.1)' }, { label: 'Moyenne', value: '0 10px 15px -3px rgba(0,0,0,0.1)' }, { label: 'Forte', value: '0 20px 25px -5px rgba(0,0,0,0.1)' }]} onChange={v => updateEffects('boxShadow', v)} />
                <SelectInput label="Transition" value={currentDesign.effects.transition} options={[{ label: 'Rapide (0.15s)', value: 'all 0.15s ease' }, { label: 'Normale (0.25s)', value: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)' }, { label: 'Lente (0.4s)', value: 'all 0.4s ease' }]} onChange={v => updateEffects('transition', v)} />
                <TextInput label="Rayon des bordures" value={currentDesign.effects.borderRadius} onChange={v => updateEffects('borderRadius', v)} placeholder="ex: 8px" />
              </div>
            )}
            {activeTab === 'buttons' && currentDesign.buttons && (
              <div className="section">
                <h3>Boutons</h3>
                {(['primary', 'secondary', 'outline'] as const).map(btnType => {
                  const btn = currentDesign.buttons?.[btnType];
                  if (!btn) return null;
                  return (
                    <div key={btnType} className="button-group">
                      <h4>{btnType === 'primary' ? 'Principal' : btnType === 'secondary' ? 'Secondaire' : 'Contour'}</h4>
                      <TextInput label="Padding" value={btn.padding || ''} onChange={v => updateButton(btnType, 'padding', v)} placeholder="ex: 12px 28px" />
                      <ColorInput label="Couleur du texte" value={btn.textColor || ''} onChange={v => updateButton(btnType, 'textColor', v)} />
                      {btn.borderColor !== undefined && <ColorInput label="Couleur de bordure" value={btn.borderColor} onChange={v => updateButton(btnType, 'borderColor', v)} />}
                      <SelectInput label="Rayon de bordure" value={btn.borderRadius || ''} options={[{ label: 'Carré', value: '0px' }, { label: 'Légèrement arrondi', value: '4px' }, { label: 'Arrondi', value: '8px' }, { label: 'Pilule', value: '9999px' }]} onChange={v => updateButton(btnType, 'borderRadius', v)} />
                      <ColorInput label="Fond" value={btn.backgroundColor || ''} onChange={v => updateButton(btnType, 'backgroundColor', v)} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="controls-footer">
            <button className="btn-cancel" onClick={onClose}>Annuler</button>
            <button className="btn-save" onClick={handleSave} disabled={saving || !design}>
              {saving ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>
      {feedback && <div className="feedback-toast">✅ {feedback}</div>}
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
        .design-controls {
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
        .tabs {
          display: flex;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        .tab {
          flex: 1;
          padding: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 500;
          color: #64748b;
          transition: all 0.2s;
        }
        .tab.active {
          color: #1A4D8C;
          border-bottom: 2px solid #1A4D8C;
          background: white;
        }
        .controls-body {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }
        .section {
          margin-bottom: 1.5rem;
        }
        .section h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
          color: #1e293b;
        }
        .subgroup {
          margin-top: 0.75rem;
          padding: 0.5rem;
          background: #f1f5f9;
          border-radius: 8px;
        }
        .inline-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }
        .inline-row span {
          width: 40px;
          font-weight: 600;
        }
        .inline-row input[type="range"] {
          flex: 1;
        }
        .weight-value {
          width: 35px;
          text-align: right;
          font-size: 0.8rem;
        }
        .button-group {
          margin-bottom: 1.5rem;
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #fefefe;
        }
        .button-group h4 {
          font-size: 0.9rem;
          margin: 0 0 0.75rem 0;
          color: #334155;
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
        .feedback-toast {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #10B981;
          color: white;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          z-index: 2100;
          animation: fadeInOut 1s ease forwards;
        }
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(10px); }
          15% { opacity: 1; transform: translateY(0); }
          85% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); visibility: hidden; }
        }
      `}</style>
    </div>
  );
}

// Reusable components (same as before)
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
        label { width: 90px; font-size: 0.8rem; }
        input[type="color"] { width: 48px; height: 36px; border-radius: 8px; border: 1px solid #ccc; }
        input[type="text"] { flex: 1; padding: 0.3rem 0.6rem; border-radius: 6px; border: 1px solid #ccc; }
      `}</style>
    </div>
  );
}
function TextInput({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="text-input-row">
      <label>{label}</label>
      <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
      <style jsx>{`
        .text-input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        label { width: 90px; font-size: 0.8rem; }
        input { flex: 1; padding: 0.3rem 0.6rem; border-radius: 6px; border: 1px solid #ccc; }
      `}</style>
    </div>
  );
}
function SelectInput({ label, value, options, onChange }: { label: string; value: string; options: { label: string; value: string }[]; onChange: (v: string) => void }) {
  return (
    <div className="select-input-row">
      <label>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}>
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      <style jsx>{`
        .select-input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        label { width: 90px; font-size: 0.8rem; }
        select { flex: 1; padding: 0.3rem 0.6rem; border-radius: 6px; border: 1px solid #ccc; background: white; }
      `}</style>
    </div>
  );
}