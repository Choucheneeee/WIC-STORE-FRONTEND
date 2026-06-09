'use client';

import { useRouter } from 'next/navigation';

interface TopBarProps {
  storeId: string | string[];
  isPublished: boolean;
  onTogglePublish: () => void;
  onMobileNavToggle: () => void;
  mounted: boolean;
  /** Whether an active template is currently assigned to the store */
  hasTemplate?: boolean;
}

export default function TopBar({
  storeId,
  isPublished,
  onTogglePublish,
  onMobileNavToggle,
  mounted,
  hasTemplate = false,
}: TopBarProps) {
  const router = useRouter();

  const handleVoirLeSite = () => {
    if (!storeId) return;
    window.open(`/store/${storeId}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className={`topbar ${mounted ? 'in' : ''}`}>
      <button className="ham" onClick={onMobileNavToggle} aria-label="Menu">
        <span /><span /><span />
      </button>

      <div
        className="brand"
        onClick={() => router.push('/adminstore/dashboard/mes-stores')}
      >
        <div className="brand-mark">🏪</div>
        <span className="brand-name">WicStore</span>
      </div>

      <div className="sep" />

      <nav className="crumbs">
        <span>Dashboard</span>
        <span className="arr">›</span>
        <span>Mes Boutiques</span>
        <span className="arr">›</span>
        <b>Boutique #{String(storeId).slice(0, 8)}</b>
      </nav>

      <div className="spacer" />

      <div className="topbar-right">
        <button
          className="btn-back"
          onClick={() => router.push('/adminstore/dashboard/mes-stores')}
        >
          ← Retour aux boutiques
        </button>

        <button
          className={`pill ${isPublished ? 'pill-live' : 'pill-off'}`}
          onClick={onTogglePublish}
        >
          <span className="dot" />
          {isPublished ? 'En ligne' : 'Hors ligne'}
        </button>

        {/* "Aperçu" — opens the storefront in a new tab */}
        <button
          className="btn btn-ghost"
          onClick={handleVoirLeSite}
          title={
            hasTemplate
              ? 'Prévisualiser le site'
              : 'Aucun template — choisissez un template d\'abord'
          }
          style={{ opacity: hasTemplate ? 1 : 0.55 }}
        >
          Aperçu 👁
        </button>

        <button className="btn btn-coral" onClick={handleVoirLeSite}>
          Voir le site ↗
        </button>
      </div>
    </header>
  );
}
