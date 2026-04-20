// components/store/TopBar.tsx
'use client';
import { useRouter } from 'next/navigation';

interface TopBarProps {
  storeId: string | string[];
  isPublished: boolean;
  onTogglePublish: () => void;
  onMobileNavToggle: () => void;
  mounted: boolean;
}

export default function TopBar({
  storeId,
  isPublished,
  onTogglePublish,
  onMobileNavToggle,
  mounted
}: TopBarProps) {
  const router = useRouter();
  return (
    <header className={`topbar ${mounted ? 'in' : ''}`}>
      <button className="ham" onClick={onMobileNavToggle} aria-label="Menu">
        <span /><span /><span />
      </button>
      <div className="brand" onClick={() => router.push('/adminstore/dashboard/mes-stores')}>
        <div className="brand-mark">🏪</div>
        <span className="brand-name">WicStore</span>
      </div>
      <div className="sep" />
      <nav className="crumbs">
        <span>Dashboard</span><span className="arr">›</span>
        <span>Mes Boutiques</span><span className="arr">›</span>
        <b>Boutique #{String(storeId).slice(0, 8)}</b>
      </nav>
      <div className="spacer" />
      <div className="topbar-right">
        <button className="btn-back" onClick={() => router.push('/adminstore/dashboard/mes-stores')}>
          ← Retour aux boutiques
        </button>
        <button className={`pill ${isPublished ? 'pill-live' : 'pill-off'}`} onClick={onTogglePublish}>
          <span className="dot" />
          {isPublished ? 'En ligne' : 'Hors ligne'}
        </button>
        <button className="btn btn-ghost">Aperçu</button>
        <button className="btn btn-coral">Publier ↗</button>
      </div>
    </header>
  );
}