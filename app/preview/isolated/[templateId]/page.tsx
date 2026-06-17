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
  const [customData, setCustomData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [fallbackDesign, setFallbackDesign] = useState<DesignSettings | null>(null);

  useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    if (event.data.type === 'UPDATE_DESIGN') {
      setDesign(event.data.design);
    }
    if (event.data.type === 'UPDATE_LAYOUT') {
      setJsonConfig(event.data.jsonConfig);
    }
    if (event.data.type === 'UPDATE_DATA') {
      setCustomData(event.data.data);
    }
    if (event.data.type === 'HIGHLIGHT_SECTION') {
  const sectionName = event.data.section;
  // Remove all existing highlights
  document.querySelectorAll('.section-highlight').forEach(el => el.classList.remove('section-highlight'));
  if (sectionName) {
    if (sectionName === '*') {
      // Highlight the whole preview area
      const preview = document.querySelector('.preview-area');
      if (preview) {
        preview.classList.add('section-highlight');
        preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      const target = document.querySelector(`[data-section-type="${sectionName}"]`);
      if (target) {
        target.classList.add('section-highlight');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }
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
  window.parent.postMessage({ type: 'PREVIEW_READY' }, '*');
  return () => window.removeEventListener('message', handleMessage);
}, []);

  // Load template metadata (once)
  useEffect(() => {
    if (!templateId) return;
    fetch(`/api/templates/${templateId}?t=${Date.now()}`)
      .then(res => res.json())
      .then(data => {
        setTemplate(data);
        setFallbackDesign(data.design?.designSettings);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [templateId]);

  // Inject CSS variables
  useEffect(() => {
    if (!design && !fallbackDesign) return;
    const activeDesign = design || fallbackDesign;
    if (!activeDesign) return;
    const style = document.createElement('style');

    style.textContent = `
  :root {
    --primary: ${activeDesign.colors.primary};
    --secondary: ${activeDesign.colors.secondary};
    --background: ${activeDesign.colors.background};
    --text: ${activeDesign.colors.text};
    --text-light: ${activeDesign.colors.textLight};
    --border: ${activeDesign.colors.border};
    --heading-font: ${activeDesign.typography.headingFont};
    --body-font: ${activeDesign.typography.bodyFont};
    --box-shadow: ${activeDesign.effects.boxShadow};
    --transition: ${activeDesign.effects.transition};
    --border-radius: ${activeDesign.effects.borderRadius};
  }
  .section-wrapper {
    position: relative;
  }
  .section-highlight {
    outline: 4px solid #ff0000 !important;
    outline-offset: 4px !important;
    background-color: rgba(255, 0, 0, 0.08) !important;
    border-radius: 4px;
    transition: outline 0.2s, background-color 0.2s;
  }
  .highlight-flash {
    outline: 3px solid #10B981;
    outline-offset: 4px;
    transition: outline 0.1s ease;
  }
`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [design, fallbackDesign]);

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

  // Wait for both layout and custom data (or fallback to template demo data after a timeout)
  const isReady = !loading && jsonConfig !== null; // we render as soon as layout is received
  if (!isReady) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Chargement du thème…</div>;
  }
  if (!template) return <div style={{ padding: '2rem', textAlign: 'center' }}>Aucune donnée</div>;

  // Use custom data if available, otherwise fallback to template's demo_data
  const demoData = customData || template.demo_data || {};
  const processedConfig = replaceVariables(jsonConfig, demoData);
  console.log('Processed config home sections:', processedConfig.pages.home.sections);

  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages || {})[0]];
  if (!homePage) return <div style={{ padding: '2rem', textAlign: 'center' }}>Aucune page trouvée.</div>;

  const effectiveDesign = design || fallbackDesign;
  if (!effectiveDesign) return <div>Chargement du design…</div>;

  // ... inside the return, replace the section mapping with:
return (
  <DesignProvider design={effectiveDesign}>
    {homePage.sections
      .filter((section: any) => section.visible !== false)
      .map((section: any, idx: number) => {
        const Component = Sections[section.type as keyof typeof Sections];
        if (!Component) return <div key={idx}>Composant "{section.type}" non trouvé</div>;
        return (
          <div
  key={`${idx}-${section.visible}`}
  data-section-type={section.type}
  className="section-wrapper"
>
            <Component {...section.props} design={effectiveDesign} />
          </div>
        );
      })}
  </DesignProvider>
);
}