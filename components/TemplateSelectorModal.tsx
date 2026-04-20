'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface Template {
  id: string;
  name: string;
  display_name: string;
  description: string;
  preview_image: string;
  category?: { nom: string };
  is_premium: boolean;
}

interface TemplateSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (templateId: string) => Promise<void>;
  currentTemplateId?: string;
}

export default function TemplateSelectorModal({
  isOpen,
  onClose,
  onSelect,
  currentTemplateId,
}: TemplateSelectorModalProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/templates')
        .then((res) => {
          if (!res.ok) throw new Error('Erreur chargement templates');
          return res.json();
        })
        .then((data) => {
          setTemplates(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [isOpen]);

  const handleConfirm = async () => {
    if (!selectedId) return;
    setSubmitting(true);
    try {
      await onSelect(selectedId);
      onClose();
    } catch (err: any) {
      alert(err.message || 'Erreur lors du changement de template');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          maxWidth: '900px',
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto',
          padding: '1.5rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1A4D8C' }}>Choisir un nouveau thème</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
            ✕
          </button>
        </div>

        {loading && <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement des templates...</div>}
        {error && <div style={{ color: 'red', textAlign: 'center', padding: '2rem' }}>Erreur : {error}</div>}

        {!loading && !error && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
            {templates.map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedId(template.id)}
                style={{
                  border: selectedId === template.id ? '3px solid #1A4D8C' : '1px solid #e2e8f0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: 'white',
                }}
              >
                <Image
                  src={template.preview_image || '/placeholder.jpg'}
                  alt={template.display_name}
                  width={300}
                  height={180}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                />
                <div style={{ padding: '0.75rem' }}>
                  <h3 style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{template.display_name}</h3>
                  <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{template.description?.slice(0, 60)}...</p>
                  {template.is_premium && (
                    <span style={{ fontSize: '0.7rem', background: '#f0ad4e', color: 'white', padding: '2px 6px', borderRadius: '4px' }}>
                      Premium
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button
            onClick={onClose}
            style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', background: 'white' }}
          >
            Annuler
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedId || submitting}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              background: '#1A4D8C',
              color: 'white',
              border: 'none',
              cursor: selectedId && !submitting ? 'pointer' : 'not-allowed',
              opacity: selectedId && !submitting ? 1 : 0.6,
            }}
          >
            {submitting ? 'Mise à jour...' : 'Appliquer ce thème'}
          </button>
        </div>
      </div>
    </div>
  );
}