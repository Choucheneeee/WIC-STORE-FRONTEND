'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import { DesignSettings, DesignProvider } from '@/context/DesignContext';

export default function IsolatedPreview() {
  const { templateId } = useParams();
  const [design, setDesign] = useState<DesignSettings | null>(null);
  const [template, setTemplate] = useState<any>(null);
  const [jsonConfig, setJsonConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Listen for design and layout updates from parent
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'UPDATE_DESIGN') {
        setDesign(event.data.design);
      }
      if (event.data.type === 'UPDATE_LAYOUT') {
        setJsonConfig(event.data.jsonConfig);
      }
      if (event.data.type === 'HIGHLIGHT_ELEMENT' && event.data.selector) {
        const el = document.querySelector(event.data.selector);
        if (el) {
          el.classList.add('highlight-flash');
          setTimeout(() => el.classList.remove('highlight-flash'), 800);
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Load template data (once)
  useEffect(() => {
    if (!templateId) return;
    fetch(`/api/templates/${templateId}`)
      .then(res => res.json())
      .then(data => {
        setTemplate(data);
        setJsonConfig(data.json_config);
        setDesign(data.design?.designSettings);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [templateId]);

  // Inject global CSS variables
  useEffect(() => {
    if (!design) return;
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --primary: ${design.colors.primary};
        --secondary: ${design.colors.secondary};
        --background: ${design.colors.background};
        --text: ${design.colors.text};
        --text-light: ${design.colors.textLight};
        --border: ${design.colors.border};
        --heading-font: ${design.typography.headingFont};
        --body-font: ${design.typography.bodyFont};
        --box-shadow: ${design.effects.boxShadow};
        --transition: ${design.effects.transition};
        --border-radius: ${design.effects.borderRadius};
      }
      .highlight-flash {
        outline: 3px solid #10B981;
        outline-offset: 4px;
        transition: outline 0.1s ease;
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, [design]);

  // Load external CSS from template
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

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Chargement…</div>;
  if (!template || !design || !jsonConfig) return <div style={{ padding: '2rem', textAlign: 'center' }}>Aucune donnée</div>;

  const demoData = template.demo_data || {};
  const processedConfig = replaceVariables(jsonConfig, demoData);
  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages || {})[0]];
  if (!homePage) return <div style={{ padding: '2rem', textAlign: 'center' }}>Aucune page trouvée.</div>;

  return (
    <DesignProvider design={design}>
      {homePage.sections.map((section: any, idx: number) => {
        const Component = Sections[section.type as keyof typeof Sections];
        if (!Component) return <div key={idx}>Composant "{section.type}" non trouvé</div>;
        return <Component key={idx} {...section.props} design={design} />;
      })}
    </DesignProvider>
  );
}