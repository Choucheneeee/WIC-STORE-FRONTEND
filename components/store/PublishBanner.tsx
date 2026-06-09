'use client';

import { useState } from 'react';

interface PublishBannerProps {
  isPublished: boolean;
  onTogglePublish: () => void;
  /** The numeric store ID — required to build the "Voir le site" URL */
  storeId?: string | number;
  /** Whether the store has an active template assigned */
  hasTemplate?: boolean;
}

export default function PublishBanner({
  isPublished,
  onTogglePublish,
  storeId,
  hasTemplate = false,
}: PublishBannerProps) {
  const [loadingPreview, setLoadingPreview] = useState(false);

  const handleVoirLeSite = () => {
    if (!storeId) return;

    setLoadingPreview(true);
    // Open in a new tab so the dashboard stays open
    window.open(`/store/${storeId}`, '_blank', 'noopener,noreferrer');
    // Reset after a short delay (the navigation happens in the new tab)
    setTimeout(() => setLoadingPreview(false), 800);
  };

  return (
    <div className={`pub-banner ${isPublished ? '' : 'offline'}`}>
      <div className="pub-text">
        <h3>
          {isPublished ? '✅ Boutique en ligne' : '⚠️ Boutique hors ligne'}
        </h3>
        <p>
          {isPublished
            ? hasTemplate
              ? 'Accessible aux visiteurs — cliquez sur "Voir le site" pour prévisualiser.'
              : 'Boutique en ligne mais aucun template sélectionné.'
            : 'Publiez votre boutique pour la rendre visible au public.'}
        </p>
      </div>

      <div className="pub-btns">
        <button className="btn btn-glass" onClick={onTogglePublish}>
          {isPublished ? 'Dépublier' : 'Publier'}
        </button>

        <button
          className="btn btn-solid-white"
          onClick={handleVoirLeSite}
          disabled={!storeId || loadingPreview}
          title={
            !hasTemplate
              ? 'Aucun template sélectionné — choisissez un template d\'abord'
              : 'Ouvrir le site dans un nouvel onglet'
          }
          style={{
            opacity: !storeId ? 0.5 : 1,
            cursor: !storeId ? 'not-allowed' : 'pointer',
          }}
        >
          {loadingPreview ? '…' : 'Voir le site →'}
        </button>
      </div>
    </div>
  );
}
