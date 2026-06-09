'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import * as Sections from '@/components/templates/sections';
import { replaceVariables } from '@/lib/template-engine';
import { DesignSettings, DesignProvider } from '@/context/DesignContext';

// ─── Types ───────────────────────────────────────────────────────────────────

interface StoreData {
  id: number;
  name: string;
  description?: string;
  address?: string;
  ville?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  is_active: boolean;
  categorie?: { id: number; nom: string };
}

interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  image?: string;
  store_id: number;
}

interface TempStoreData {
  id: number;
  template_id: string;
  json_config: any;
  data_config: any;
  color_config: any;
  is_active: boolean;
  subdomain?: string;
  template: {
    id: string;
    name: string;
    display_name: string;
    template_key: string;
    json_config: any;
    demo_data: any;
    design: any;
    preview_image?: string;
  };
}

interface StorefrontPayload {
  store: StoreData;
  tempStore: TempStoreData | null;
  products: Product[];
}

// ─── Default design fallback ─────────────────────────────────────────────────

const DEFAULT_DESIGN: DesignSettings = {
  colors: {
    primary: '#1A4D8C',
    secondary: '#3D405B',
    background: '#FFFFFF',
    text: '#1E1E1E',
    textLight: '#6C757D',
    border: '#E9ECEF',
  },
  typography: {
    headingFont: "'Sora', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    baseFontSize: '16px',
    headingWeights: { h1: 700, h2: 700, h3: 600, h4: 600, h5: 500 },
  },
  spacing: {
    containerMaxWidth: '1200px',
    sectionPaddingTop: '80px',
    sectionPaddingBottom: '80px',
    gutter: '15px',
  },
  buttons: {
    primary: {
      class: 'tf-button style1',
      backgroundColor: 'var(--primary)',
      textColor: '#FFFFFF',
      borderRadius: '30px',
      padding: '12px 30px',
    },
    secondary: {
      class: 'tf-button style2',
      backgroundColor: 'transparent',
      borderColor: 'var(--primary)',
      textColor: 'var(--primary)',
      borderRadius: '30px',
      padding: '12px 30px',
    },
    outline: {
      class: 'tf-button style3',
      backgroundColor: 'transparent',
      borderColor: 'var(--primary)',
      textColor: 'var(--primary)',
      borderRadius: '30px',
      padding: '10px 25px',
    },
  },
  effects: {
    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    borderRadius: '8px',
  },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function StorefrontPage() {
  const { storeId } = useParams<{ storeId: string }>();

  const [payload, setPayload] = useState<StorefrontPayload | null>(null);
  const [design, setDesign] = useState<DesignSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ── 1. Fetch all data in one call ──────────────────────────────────────────
  useEffect(() => {
    if (!storeId) return;

    fetch(`/api/store/${storeId}/storefront`, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: StorefrontPayload) => {
        setPayload(data);

        // Extract design from color_config (saved by LiveColorEditor)
        // Then fall back to template.design, then default
        const colorConfig = data.tempStore?.color_config;
        const templateDesign = data.tempStore?.template?.design?.designSettings;

        const resolvedDesign: DesignSettings =
          (colorConfig?.designSettings as DesignSettings) ||
          (colorConfig as DesignSettings) ||
          (templateDesign as DesignSettings) ||
          DEFAULT_DESIGN;

        setDesign(resolvedDesign);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [storeId]);

  // ── 2. Inject CSS variables whenever design changes ───────────────────────
  useEffect(() => {
    if (!design) return;
    const style = document.createElement('style');
    style.id = 'storefront-design-vars';
    style.textContent = `
      :root {
        --primary:       ${design.colors.primary};
        --secondary:     ${design.colors.secondary};
        --background:    ${design.colors.background};
        --text:          ${design.colors.text};
        --text-light:    ${design.colors.textLight};
        --border:        ${design.colors.border};
        --heading-font:  ${design.typography.headingFont};
        --body-font:     ${design.typography.bodyFont};
        --box-shadow:    ${design.effects.boxShadow};
        --transition:    ${design.effects.transition};
        --border-radius: ${design.effects.borderRadius};
      }
      body { background: ${design.colors.background}; }
    `;
    document.head.appendChild(style);
    return () => {
      document.getElementById('storefront-design-vars')?.remove();
    };
  }, [design]);

  // ── 3. Load external CSS declared in json_config.styles ───────────────────
  useEffect(() => {
    if (!payload?.tempStore) return;

    // Prefer the TempStore's customised json_config; fall back to template's original
    const jsonConfig =
      payload.tempStore.json_config || payload.tempStore.template?.json_config;
    const styles: string[] = Array.isArray(jsonConfig?.styles)
      ? jsonConfig.styles
      : [];

    if (!styles.length) return;

    const links = styles.map((href: string) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    return () => links.forEach((l) => l.remove());
  }, [payload]);

  // ── Loading state ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          background: '#f8fafc',
          gap: '1rem',
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            border: '4px solid #e2e8f0',
            borderTop: '4px solid #1A4D8C',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          Chargement du site…
        </p>
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error || !payload) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          background: '#f8fafc',
          gap: '1rem',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ fontSize: '3rem' }}>🏪</div>
        <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: 700 }}>
          Boutique introuvable
        </h1>
        <p style={{ color: '#64748b', maxWidth: 400 }}>
          {error || "Cette boutique n'existe pas ou n'est plus disponible."}
        </p>
      </div>
    );
  }

  // ── No template assigned ─────────────────────────────────────────────────
  if (!payload.tempStore) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          background: '#f8fafc',
          gap: '1rem',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div style={{ fontSize: '3rem' }}>🎨</div>
        <h1 style={{ color: '#1e293b', fontSize: '1.4rem', fontWeight: 700 }}>
          Aucun template sélectionné
        </h1>
        <p style={{ color: '#64748b', maxWidth: 400 }}>
          La boutique <strong>{payload.store.name}</strong> n'a pas encore de
          template actif. Connectez-vous à votre tableau de bord pour en
          choisir un.
        </p>
      </div>
    );
  }

  // ── Build the real store data object to inject into template variables ────
  const storeInfo = payload.store;
  const products = payload.products;

  // Merge real store data into data_config so {{store.name}} etc. resolve
  // to actual values. We keep demo_data as a deep fallback.
  const runtimeData = {
    ...(payload.tempStore.data_config || {}),
    store: {
      ...(payload.tempStore.data_config?.store || {}),
      name: storeInfo.name,
      description: storeInfo.description || '',
      address: storeInfo.address || '',
      ville: storeInfo.ville || '',
      phone: storeInfo.phone || '',
    },
    products: products.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description || '',
      price: p.price,
      stock: p.stock,
      image: p.image
        ? p.image.startsWith('http')
          ? p.image
          : `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3100'}${p.image}`
        : '/placeholder.jpg',
    })),
  };

  // Resolve {{variables}} in json_config using real data
  const jsonConfig =
    payload.tempStore.json_config || payload.tempStore.template?.json_config;
  const processedConfig = replaceVariables(jsonConfig, runtimeData);
  const homePage =
    processedConfig?.pages?.home ||
    processedConfig?.pages?.[Object.keys(processedConfig?.pages || {})[0]];

  if (!homePage?.sections?.length) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          padding: '2rem',
        }}
      >
        <p style={{ color: '#64748b' }}>
          Ce template ne contient aucune section à afficher.
        </p>
      </div>
    );
  }

  // ── Render the storefront ─────────────────────────────────────────────────
  return (
    <DesignProvider design={design!}>
      {homePage.sections.map((section: any, idx: number) => {
        const Component =
          Sections[section.type as keyof typeof Sections];
        if (!Component) {
          // Silent skip — unknown section types don't break the page
          return null;
        }
        return (
          <Component
            key={idx}
            {...section.props}
            design={design}
            // Pass real products to sections that display them
            products={products}
            storeName={storeInfo.name}
          />
        );
      })}
    </DesignProvider>
  );
}
