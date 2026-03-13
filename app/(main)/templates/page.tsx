'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Template {
  id: string;
  name: string;
  display_name: string;
  description: string;
  preview_image: string;
  category: { nom: string };
  is_premium: boolean;
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null); // pour la modale

  useEffect(() => {
    fetch('/api/templates')
      .then((res) => {
        if (!res.ok) throw new Error('Erreur réseau');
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
  }, []);

  if (loading) return <div style={{ color: 'black' }}>Chargement...</div>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>Choisissez un template</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {templates.map((template) => (
          <div key={template.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <Image
              src={template.preview_image || '/placeholder.jpg'}
              alt={template.display_name}
              width={300}
              height={200}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '16px' }}>
              <h3 style={{ color: '#333', marginBottom: '8px' }}>{template.display_name}</h3>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>{template.description}</p>
              <p style={{ color: '#666', fontSize: '14px' }}>Catégorie : {template.category?.nom}</p>
              {template.is_premium && (
                <span style={{ display: 'inline-block', backgroundColor: '#f0ad4e', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', marginTop: '8px' }}>Premium</span>
              )}
              <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
               <Link href={`/preview/${template.id}`} style={{ textDecoration: 'none', backgroundColor: '#0070f3', color: 'white', padding: '8px 16px', borderRadius: '4px', fontSize: '14px' }}>
                  Voir détail
                </Link>
                {/* <button
                  onClick={() => setSelectedImage(template.preview_image)}
                  style={{ backgroundColor: '#fff', border: '1px solid #0070f3', color: '#0070f3', padding: '8px 16px', borderRadius: '4px', fontSize: '14px', cursor: 'pointer' }}
                >
                  Aperçu
                </button> */}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modale d'aperçu */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <Image
              src={selectedImage}
              alt="Aperçu du template"
              width={1200}
              height={800}
              style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
            />
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}