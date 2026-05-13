// components/store/TemplateModal/TemplatePreview.tsx
'use client';
import { useEffect, useState } from 'react';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import { DesignSettings, DesignProvider } from '@/context/DesignContext';

interface TemplatePreviewProps {
  templateId: string;
  onBack: () => void;
  design?: DesignSettings | null;   // 🆕 optional design override
}

export default function TemplatePreview({ templateId, onBack, design: externalDesign }: TemplatePreviewProps) {
  const [template, setTemplate] = useState<any>(null);
  const [design, setDesign] = useState<DesignSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  console.log('Fetching template:', templateId);
  console.log('externalDesign:', externalDesign);
  useEffect(() => {
    if (!templateId) return;
    fetch(`/api/templates/${templateId}`)
      .then(res => {
        if (!res.ok) throw new Error('Template introuvable');
        return res.json();
      })
      .then(data => {
        setTemplate(data);
        // Use external design if provided, otherwise use template's design
        if (externalDesign) {
          setDesign(externalDesign);
        } else {
          const templateDesign = data.design?.designSettings;
          if (templateDesign) setDesign(templateDesign);
          else setDesign(defaultDesign);
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [templateId, externalDesign]);

  // Inject CSS variables (the same as before)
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
    return () => style.remove();
  }, [design]);

  if (loading) return <div>Chargement de l’aperçu…</div>;
  if (error) return <div>Erreur : {error}</div>;
  if (!template || !design) return null;

  const demoData = template.demo_data || {};
  const processedConfig = replaceVariables(template.json_config, demoData);
  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages)[0]];
  if (!homePage) return <div>Aucune page trouvée.</div>;

  return (
    <DesignProvider design={design}>
      <div>
        <div className="preview-header">
          <button className="btn-back-to-list" onClick={onBack}>← Retour</button>
        </div>
        <div>
          {homePage.sections.map((section: any, idx: number) => {
            const Component = Sections[section.type as keyof typeof Sections];
            if (!Component) return <div key={idx}>Composant "{section.type}" non trouvé</div>;
            return <Component key={idx} {...section.props} design={design} />;
          })}
        </div>
      </div>
    </DesignProvider>
  );
}



const defaultDesign: DesignSettings = {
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
};