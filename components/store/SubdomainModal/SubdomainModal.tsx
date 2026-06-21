'use client';
import { useState, useEffect, useCallback } from 'react';

interface SubdomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

type CheckState = 'idle' | 'checking' | 'available' | 'taken' | 'invalid';

export default function SubdomainModal({ isOpen, onClose, storeId }: SubdomainModalProps) {
  const [current, setCurrent]       = useState<string | null>(null);
  const [value, setValue]           = useState('');
  const [checkState, setCheckState] = useState<CheckState>('idle');
  const [checkMsg, setCheckMsg]     = useState('');
  const [saving, setSaving]         = useState(false);
  const [saveMsg, setSaveMsg]       = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading]       = useState(true);

  // ─── Load current subdomain ───────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setSaveMsg(null);
    setCheckState('idle');
    setCheckMsg('');

    const token = localStorage.getItem('token');
    fetch(`/api/store/${storeId}/subdomain`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(r => r.json())
      .then(d => {
        const sub = d.data?.subdomain ?? null;
        setCurrent(sub);
        setValue(sub ?? '');
      })
      .catch(() => {
        setCurrent(null);
        setValue('');
      })
      .finally(() => setLoading(false));
  }, [isOpen, storeId]);

  // ─── Debounced availability check ────────────────────────────────────────
  const checkAvailability = useCallback(
    (() => {
      let timer: ReturnType<typeof setTimeout>;
      return (val: string) => {
        clearTimeout(timer);
        const trimmed = val.toLowerCase().trim();

        if (!trimmed) {
          setCheckState('idle');
          setCheckMsg('');
          return;
        }

        // Basic client-side validation first
        if (trimmed.length < 3) {
          setCheckState('invalid');
          setCheckMsg('Minimum 3 caractères');
          return;
        }
        if (trimmed.length > 50) {
          setCheckState('invalid');
          setCheckMsg('Maximum 50 caractères');
          return;
        }
        if (!/^[a-z0-9]([a-z0-9-]{1,48}[a-z0-9])?$/.test(trimmed)) {
          setCheckState('invalid');
          setCheckMsg('Lettres minuscules, chiffres et tirets uniquement. Ne peut pas commencer ni finir par un tiret.');
          return;
        }

        // If unchanged from current saved value, no need to check
        if (trimmed === (current ?? '').toLowerCase().trim()) {
          setCheckState('idle');
          setCheckMsg('');
          return;
        }

        setCheckState('checking');
        setCheckMsg('Vérification…');

        timer = setTimeout(async () => {
          try {
            const token = localStorage.getItem('token');
            const url = `/api/store/check-subdomain?subdomain=${encodeURIComponent(trimmed)}&excludeStoreId=${storeId}`;
            const res = await fetch(url, {
              headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.data?.error) {
              setCheckState('invalid');
              setCheckMsg(data.data.error);
            } else if (data.data?.available) {
              setCheckState('available');
              setCheckMsg('Disponible ✓');
            } else {
              setCheckState('taken');
              setCheckMsg('Ce sous-domaine est déjà pris');
            }
          } catch {
            setCheckState('idle');
            setCheckMsg('');
          }
        }, 500);
      };
    })(),
    [current, storeId]
  );

  const handleChange = (val: string) => {
    // Force lowercase, strip spaces
    const cleaned = val.toLowerCase().replace(/\s/g, '');
    setValue(cleaned);
    setSaveMsg(null);
    checkAvailability(cleaned);
  };

  // ─── Save ─────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    const trimmed = value.toLowerCase().trim();
    if (!trimmed || checkState === 'invalid' || checkState === 'taken' || checkState === 'checking') return;

    setSaving(true);
    setSaveMsg(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/store/${storeId}/subdomain`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ subdomain: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Erreur lors de la sauvegarde');
      setCurrent(trimmed);
      setCheckState('idle');
      setCheckMsg('');
      setSaveMsg({ type: 'success', text: 'Sous-domaine enregistré avec succès !' });
    } catch (err: any) {
      setSaveMsg({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const previewUrl = value.trim()
    ? `https://${value.trim()}.wic-mobile.com`
    : 'https://votre-boutique.wic-mobile.com';

  const canSave =
    value.trim().length >= 3 &&
    checkState !== 'invalid' &&
    checkState !== 'taken' &&
    checkState !== 'checking' &&
    value.trim() !== (current ?? '');

  return (
    <div className="sd-overlay" onClick={onClose}>
      <div className="sd-container" onClick={e => e.stopPropagation()}>

        {/* ── Header ── */}
        <div className="sd-header">
          <div className="sd-header-left">
            <span className="sd-icon">🏷️</span>
            <div>
              <h2>Sous-domaine</h2>
              <p>Définissez l'adresse publique de votre boutique</p>
            </div>
          </div>
          <button className="sd-close" onClick={onClose} aria-label="Fermer">×</button>
        </div>

        {/* ── Body ── */}
        <div className="sd-body">
          {loading ? (
            <div className="sd-loading">
              <span className="sd-spinner" />
              Chargement…
            </div>
          ) : (
            <>
              {/* Current subdomain */}
              {current && (
                <div className="sd-current">
                  <span className="sd-current-label">Sous-domaine actuel</span>
                  <a
                    href={`https://${current}.wic-mobile.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sd-current-link"
                  >
                    {current}.wic-mobile.com ↗
                  </a>
                </div>
              )}

              {/* Input group */}
              <div className="sd-field-group">
                <label className="sd-label" htmlFor="subdomain-input">
                  Nouveau sous-domaine
                </label>
                <div className={`sd-input-wrap ${checkState}`}>
                  <input
                    id="subdomain-input"
                    type="text"
                    value={value}
                    onChange={e => handleChange(e.target.value)}
                    placeholder="ma-boutique"
                    autoComplete="off"
                    spellCheck={false}
                    className="sd-input"
                  />
                  <span className="sd-suffix">.wic-mobile.com</span>
                  {checkState === 'checking' && <span className="sd-spinner-sm" />}
                  {checkState === 'available' && <span className="sd-check-icon">✓</span>}
                  {(checkState === 'taken' || checkState === 'invalid') && <span className="sd-x-icon">✗</span>}
                </div>

                {/* Validation message */}
                {checkMsg && (
                  <p className={`sd-hint ${checkState}`}>{checkMsg}</p>
                )}

                <p className="sd-hint-info">
                  Lettres minuscules, chiffres et tirets uniquement. Entre 3 et 50 caractères.
                </p>
              </div>

              {/* URL Preview */}
              <div className="sd-preview">
                <span className="sd-preview-label">🔗 Aperçu de l'URL</span>
                <div className="sd-preview-bar">
                  <span className="sd-preview-protocol">https://</span>
                  <span className={`sd-preview-sub ${value.trim() ? '' : 'placeholder'}`}>
                    {value.trim() || 'votre-boutique'}
                  </span>
                  <span className="sd-preview-domain">.wic-mobile.com</span>
                </div>
              </div>

              {/* Save feedback */}
              {saveMsg && (
                <div className={`sd-save-msg ${saveMsg.type}`}>
                  {saveMsg.type === 'success' ? '✅' : '⚠️'} {saveMsg.text}
                </div>
              )}
            </>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="sd-footer">
          <button className="sd-btn-cancel" onClick={onClose}>
            Annuler
          </button>
          <button
            className="sd-btn-save"
            onClick={handleSave}
            disabled={!canSave || saving}
          >
            {saving ? (
              <><span className="sd-spinner-sm" /> Enregistrement…</>
            ) : (
              'Enregistrer'
            )}
          </button>
        </div>
      </div>

      <style jsx>{`
        /* ─── Overlay ─────────────────────────────────────────────────────── */
        .sd-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0,0,0,.48);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: sdFadeIn .18s ease;
        }
        @keyframes sdFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* ─── Container ───────────────────────────────────────────────────── */
        .sd-container {
          background: #fff;
          border-radius: 20px;
          width: 520px;
          max-width: calc(100vw - 2rem);
          box-shadow: 0 24px 60px rgba(26,77,140,.22), 0 8px 20px rgba(0,0,0,.12);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: sdSlideUp .22s cubic-bezier(.25,.46,.45,.94);
        }
        @keyframes sdSlideUp {
          from { opacity: 0; transform: translateY(24px) scale(.97); }
          to   { opacity: 1; transform: none; }
        }

        /* ─── Header ──────────────────────────────────────────────────────── */
        .sd-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.4rem 1.6rem 1.2rem;
          border-bottom: 1px solid #e2e8f0;
          background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
        }
        .sd-header-left {
          display: flex;
          align-items: center;
          gap: .9rem;
        }
        .sd-icon {
          font-size: 1.6rem;
          width: 48px;
          height: 48px;
          background: #EBF2FC;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .sd-header h2 {
          font-family: 'Sora', 'Plus Jakarta Sans', sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          color: #1A4D8C;
          margin: 0;
        }
        .sd-header p {
          font-size: .75rem;
          color: #64748b;
          margin: .15rem 0 0;
        }
        .sd-close {
          background: none;
          border: none;
          font-size: 1.8rem;
          line-height: 1;
          color: #94a3b8;
          cursor: pointer;
          padding: .2rem .4rem;
          border-radius: 8px;
          transition: background .15s, color .15s;
        }
        .sd-close:hover { background: #f1f5f9; color: #1A4D8C; }

        /* ─── Body ────────────────────────────────────────────────────────── */
        .sd-body {
          padding: 1.6rem;
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
        }

        /* Loading */
        .sd-loading {
          display: flex;
          align-items: center;
          gap: .75rem;
          color: #64748b;
          font-size: .9rem;
          padding: .5rem 0;
        }

        /* Current subdomain pill */
        .sd-current {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f0fdf4;
          border: 1px solid #86efac;
          border-radius: 10px;
          padding: .75rem 1rem;
        }
        .sd-current-label {
          font-size: .72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .06em;
          color: #15803d;
        }
        .sd-current-link {
          font-size: .82rem;
          font-weight: 600;
          color: #15803d;
          text-decoration: none;
        }
        .sd-current-link:hover { text-decoration: underline; }

        /* Input field */
        .sd-field-group {
          display: flex;
          flex-direction: column;
          gap: .5rem;
        }
        .sd-label {
          font-size: .78rem;
          font-weight: 700;
          color: #334155;
          letter-spacing: .02em;
        }
        .sd-input-wrap {
          display: flex;
          align-items: center;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          background: #f8fafc;
          transition: border-color .2s, box-shadow .2s;
          overflow: hidden;
        }
        .sd-input-wrap:focus-within { border-color: #1A4D8C; box-shadow: 0 0 0 3px rgba(26,77,140,.12); background: #fff; }
        .sd-input-wrap.available  { border-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.1); }
        .sd-input-wrap.taken      { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.1); }
        .sd-input-wrap.invalid    { border-color: #f97316; box-shadow: 0 0 0 3px rgba(249,115,22,.1); }

        .sd-input {
          flex: 1;
          border: none;
          background: transparent;
          padding: .72rem .9rem;
          font-size: .9rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #1e293b;
          outline: none;
          min-width: 0;
        }
        .sd-input::placeholder { color: #94a3b8; }

        .sd-suffix {
          font-size: .82rem;
          font-weight: 600;
          color: #64748b;
          padding: 0 .9rem 0 0;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* Inline icons */
        .sd-check-icon { color: #22c55e; font-size: 1rem; padding-right: .7rem; font-weight: 700; }
        .sd-x-icon     { color: #ef4444; font-size: 1rem; padding-right: .7rem; font-weight: 700; }

        /* Hint messages */
        .sd-hint {
          font-size: .74rem;
          font-weight: 500;
          margin: 0;
        }
        .sd-hint.available { color: #16a34a; }
        .sd-hint.taken     { color: #dc2626; }
        .sd-hint.invalid   { color: #ea580c; }
        .sd-hint.checking  { color: #64748b; }

        .sd-hint-info {
          font-size: .7rem;
          color: #94a3b8;
          margin: 0;
        }

        /* URL preview */
        .sd-preview {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 1rem 1.1rem;
          display: flex;
          flex-direction: column;
          gap: .55rem;
        }
        .sd-preview-label {
          font-size: .7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .08em;
          color: #64748b;
        }
        .sd-preview-bar {
          display: flex;
          align-items: center;
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: .5rem .85rem;
          font-size: .85rem;
          font-family: 'Courier New', monospace;
          gap: 0;
          overflow: hidden;
        }
        .sd-preview-protocol { color: #94a3b8; }
        .sd-preview-sub {
          color: #1A4D8C;
          font-weight: 700;
          transition: color .2s;
        }
        .sd-preview-sub.placeholder { color: #cbd5e1; font-style: italic; }
        .sd-preview-domain { color: #64748b; }

        /* Save feedback */
        .sd-save-msg {
          border-radius: 10px;
          padding: .75rem 1rem;
          font-size: .82rem;
          font-weight: 500;
        }
        .sd-save-msg.success { background: #f0fdf4; color: #15803d; border: 1px solid #86efac; }
        .sd-save-msg.error   { background: #fef2f2; color: #dc2626; border: 1px solid #fca5a5; }

        /* ─── Footer ──────────────────────────────────────────────────────── */
        .sd-footer {
          padding: 1rem 1.6rem;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: flex-end;
          gap: .65rem;
          background: #f8fafc;
        }
        .sd-btn-cancel {
          padding: .55rem 1.2rem;
          border-radius: 8px;
          border: 1.5px solid #e2e8f0;
          background: #fff;
          color: #475569;
          font-size: .82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all .18s;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .sd-btn-cancel:hover { border-color: #94a3b8; background: #f1f5f9; }

        .sd-btn-save {
          display: inline-flex;
          align-items: center;
          gap: .45rem;
          padding: .55rem 1.4rem;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #1A4D8C, #2563A8);
          color: #fff;
          font-size: .82rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(26,77,140,.3);
          transition: all .18s;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .sd-btn-save:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,77,140,.4); }
        .sd-btn-save:disabled { opacity: .5; cursor: not-allowed; box-shadow: none; transform: none; }

        /* ─── Spinner ─────────────────────────────────────────────────────── */
        .sd-spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(26,77,140,.15);
          border-top-color: #1A4D8C;
          border-radius: 50%;
          animation: spin .7s linear infinite;
        }
        .sd-spinner-sm {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,.3);
          border-top-color: currentColor;
          border-radius: 50%;
          animation: spin .7s linear infinite;
          flex-shrink: 0;
        }
        .sd-input-wrap .sd-spinner-sm {
          border-top-color: #1A4D8C;
          border-color: rgba(26,77,140,.2);
          margin-right: .7rem;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
