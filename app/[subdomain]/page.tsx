'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Head from 'next/head';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import { DesignSettings, DesignProvider } from '@/context/DesignContext';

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

export default function StorefrontPage() {
  const { subdomain } = useParams();
  const [storeData, setStoreData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!subdomain) return;
    const fetchStore = async () => {
      try {
        console.log('[Storefront] Fetching /api/public/store/', subdomain);
        const res = await fetch(`/api/public/store/${subdomain}`);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const result = await res.json();
        console.log('[Storefront] API response:', result);
        // The API returns { success: true, data: { ... } }
        if (result.success && result.data) {
          setStoreData(result.data);
        } else {
          throw new Error(result.error || 'Store not found');
        }
      } catch (err: any) {
        console.error('[Storefront] Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStore();
  }, [subdomain]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Chargement du magasin…</div>;
  }

  if (error || !storeData || !storeData.theme) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>{error || 'Magasin introuvable ou inactif'}</div>;
  }

  const { theme, name } = storeData;
  const designSettings = theme.color_config?.designSettings || theme.color_config || DEFAULT_DESIGN;
  const jsonConfig = theme.json_config || {};
  const dataConfig = theme.data_config || {};

  const processedConfig = replaceVariables(jsonConfig, dataConfig);
  const homePage = processedConfig.pages?.home || processedConfig.pages?.[Object.keys(processedConfig.pages || {})[0]];
  if (!homePage) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Page d'accueil non trouvée</div>;
  }

  const styles = jsonConfig.styles || [];
  const sections = homePage.sections.filter((s: any) => s.visible !== false);

  return (
    <>
      <Head>
        <title>{name || 'Boutique'}</title>
        {styles.map((href: string) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <DesignProvider design={designSettings}>
        {sections.map((section: any, idx: number) => {
          const Component = Sections[section.type as keyof typeof Sections];
          if (!Component) {
            console.warn(`Composant "${section.type}" non trouvé`);
            return null;
          }
          return (
            <div
              key={`${idx}-${section.type}`}
              data-section-type={section.type}
              className="section-wrapper"
            >
              <Component {...section.props} design={designSettings} />
            </div>
          );
        })}
      </DesignProvider>
    </>
  );
}