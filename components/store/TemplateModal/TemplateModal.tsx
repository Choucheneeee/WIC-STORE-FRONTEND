// components/store/TemplateModal/TemplateModal.tsx
'use client';
import { useState, useEffect } from 'react';
import TemplatePreview from './TemplatePreview';
import TemplateCard from './TemplateCard';

interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyTemplate: (templateId: string) => Promise<void>;
  submitting: boolean;
  storeId: string | number;
}

export default function TemplateModal({
  isOpen,
  onClose,
  onApplyTemplate,
  submitting,
  storeId,
}: TemplateModalProps) {
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentTemplateId, setCurrentTemplateId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false); // ✅ flag to prevent override

  // 1. When modal opens, fetch the store's current template ID
  useEffect(() => {
    if (!isOpen) {
      setInitialized(false); // reset for next open
      return;
    }

    const fetchCurrentTemplate = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/store/${storeId}/template`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setCurrentTemplateId(data.templateId || null);
        } else {
          setCurrentTemplateId(null);
        }
      } catch (err) {
        console.error('Failed to fetch current template:', err);
        setCurrentTemplateId(null);
      }
    };

    fetchCurrentTemplate();
  }, [isOpen, storeId]);

  // 2. Load all available templates (only once)
  useEffect(() => {
    if (isOpen && templates.length === 0 && !previewMode) {
      setLoading(true);
      fetch('/api/templates')
        .then(res => res.json())
        .then(data => {
          setTemplates(data);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [isOpen, templates.length, previewMode]);

  // 3. Once both templates and currentTemplateId are known, set the preselected ID (only once)
  useEffect(() => {
    if (!isOpen) return;
    if (templates.length > 0 && currentTemplateId !== undefined && !initialized) {
      // Check if the current template exists in the list
      const exists = templates.some(t => t.id === currentTemplateId);
      if (exists) {
        setSelectedId(currentTemplateId);
      } else {
        setSelectedId(null);
      }
      setInitialized(true); // ✅ never run again for this modal session
    }
  }, [isOpen, templates, currentTemplateId, initialized]);

  // 4. Reset modal state when closed
  useEffect(() => {
    if (!isOpen) {
      setSelectedId(null);
      setInitialized(false);
      setPreviewMode(false);
      setPreviewTemplateId(null);
    }
  }, [isOpen]);

  const handleApply = async () => {
    if (!selectedId) return;
    await onApplyTemplate(selectedId);
    onClose();
  };

  const openPreview = (templateId: string) => {
    setPreviewTemplateId(templateId);
    setPreviewMode(true);
  };

  const closePreview = () => {
    setPreviewMode(false);
    setPreviewTemplateId(null);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{previewMode ? 'Aperçu du thème' : 'Choisir un nouveau thème'}</h2>
          <button className="modal-close" onClick={previewMode ? closePreview : onClose}>✕</button>
        </div>
        <div className="modal-content">
          {previewMode && previewTemplateId ? (
            <TemplatePreview templateId={previewTemplateId} onBack={closePreview} />
          ) : (
            <>
              {loading && <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement...</div>}
              {!loading && templates.length === 0 && <div>Aucun template trouvé.</div>}
              {!loading && templates.length > 0 && (
                <div className="templates-grid">
                  {templates.map(template => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      isSelected={selectedId === template.id}
                      onSelect={() => setSelectedId(template.id)}
                      onPreview={() => openPreview(template.id)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        {!previewMode && (
          <div className="modal-actions">
            <button className="btn-cancel" onClick={onClose}>Annuler</button>
            <button className="btn-confirm" disabled={!selectedId || submitting} onClick={handleApply}>
              {submitting ? 'Mise à jour...' : 'Appliquer ce thème'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}