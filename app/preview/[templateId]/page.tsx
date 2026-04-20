'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import Link from 'next/link';

export default function PreviewPage() {
  const { templateId } = useParams();
  const [template, setTemplate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!templateId) return;
    fetch(`/api/templates/${templateId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Template introuvable');
        return res.json();
      })
      .then((data) => {
        setTemplate(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [templateId]);

  // Chargement dynamique des styles CSS du template
  useEffect(() => {
    if (!template) return;
    const styles = template.json_config?.styles;
    if (Array.isArray(styles) && styles.length) {
      const links = styles.map((href: string) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
        return link;
      });
      return () => links.forEach(link => link.remove());
    }
  }, [template]);

  // After loading styles, add this effect for scripts
useEffect(() => {
  if (!template) return;
  const scripts = template.json_config?.scripts;
  if (Array.isArray(scripts) && scripts.length) {
    const scriptEls = scripts.map((src: string) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      document.body.appendChild(script);
      return script;
    });
    return () => scriptEls.forEach(script => script.remove());
  }
}, [template]);

  if (loading) return <div>Chargement de la prévisualisation...</div>;
  if (error) return <div>Erreur : {error}</div>;

  // Utiliser les données de démonstration du template (sinon objet vide)
  const demoData = template.demo_data || {};

  const templateConfig = template.json_config;
  const processedConfig = replaceVariables(templateConfig, demoData);

  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages)[0]];
  if (!homePage) return <div>Aucune page trouvée dans ce template.</div>;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h1 style={{ marginBottom: '20px' }}>Prévisualisation : {template.display_name}</h1>
      <Link href="/templates" style={{ color: 'blue', textDecoration: 'underline' }}>
        Retour aux templates
      </Link>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
        {homePage.sections.map((section: any, index: number) => {
          const Component = Sections[section.type as keyof typeof Sections];
          if (!Component) {
            return <div key={index} style={{ color: 'red' }}>Composant "{section.type}" non trouvé</div>;
          }
          return <Component key={index} {...section.props} />;
        })}
      </div>
    </div>
  );
}