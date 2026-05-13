// app/preview/[templateId]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import Link from 'next/link';
import { DesignSettings, DesignProvider } from '@/context/DesignContext';

export default function PreviewPage() {
  const { templateId } = useParams();
  const [template, setTemplate] = useState<any>(null);
  const [design, setDesign] = useState<DesignSettings | null>(null);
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
        // Extract design settings from template.design
        const templateDesign = data.design?.designSettings;
        if (templateDesign) {
          setDesign(templateDesign);
        } else {
          // Fallback default design (should match the JSON you stored)
          setDesign({
            colors: {
              primary: "#E07A5F",
              secondary: "#3D405B",
              background: "#FFFFFF",
              text: "#1E1E1E",
              textLight: "#6C757D",
              border: "#E9ECEF"
            },
            typography: {
              headingFont: "'Sora', sans-serif",
              bodyFont: "'Plus Jakarta Sans', sans-serif",
              baseFontSize: "16px",
              headingWeights: { h1: 700, h2: 700, h3: 600, h4: 600, h5: 500 }
            },
            spacing: {
              containerMaxWidth: "1200px",
              sectionPaddingTop: "80px",
              sectionPaddingBottom: "80px",
              gutter: "15px"
            },
            buttons: {
              primary: { class: "tf-button style1", backgroundColor: "var(--primary)", textColor: "#FFFFFF", borderRadius: "30px", padding: "12px 30px" },
              secondary: { class: "tf-button style2", backgroundColor: "transparent", borderColor: "var(--primary)", textColor: "var(--primary)", borderRadius: "30px", padding: "12px 30px" },
              outline: { class: "tf-button style3", backgroundColor: "transparent", borderColor: "var(--primary)", textColor: "var(--primary)", borderRadius: "30px", padding: "10px 25px" }
            },
            effects: { boxShadow: "0 5px 20px rgba(0,0,0,0.05)", transition: "all 0.3s ease", borderRadius: "8px" }
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [templateId]);

  // Inject CSS variables into document head (optional but simpler)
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
    `;
    document.head.appendChild(style);
    return () => { style.remove(); };
  }, [design]);

  // Load external CSS files from template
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

  if (loading) return <div>Chargement de la prévisualisation...</div>;
  if (error) return <div>Erreur : {error}</div>;

  const demoData = template.demo_data || {};
  const processedConfig = replaceVariables(template.json_config, demoData);
  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages)[0]];
  if (!homePage) return <div>Aucune page trouvée dans ce template.</div>;

  return (
    <DesignProvider design={design!}>
      <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
        <h1 style={{ marginBottom: '20px' }}>Prévisualisation : {template.display_name}</h1>
        <Link href="/templates" style={{ color: 'blue', textDecoration: 'underline' }}>Retour aux templates</Link>
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
          {homePage.sections.map((section: any, index: number) => {
            const Component = Sections[section.type as keyof typeof Sections];
            if (!Component) {
              return <div key={index} style={{ color: 'red' }}>Composant "{section.type}" non trouvé</div>;
            }
            // Pass design prop to each component (context also available)
            return <Component key={index} {...section.props} design={design} />;
          })}
        </div>
      </div>
    </DesignProvider>
  );
}