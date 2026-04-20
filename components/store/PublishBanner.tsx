// components/store/PublishBanner.tsx
interface PublishBannerProps {
  isPublished: boolean;
  onTogglePublish: () => void;
}

export default function PublishBanner({ isPublished, onTogglePublish }: PublishBannerProps) {
  return (
    <div className={`pub-banner ${isPublished ? '' : 'offline'}`}>
      <div className="pub-text">
        <h3>{isPublished ? '✅ Boutique en ligne' : '⚠️ Boutique hors ligne'}</h3>
        <p>
          {isPublished
            ? 'Accessible aux visiteurs — dernière mise à jour il y a 2h'
            : 'Publiez votre boutique pour la rendre visible au public'}
        </p>
      </div>
      <div className="pub-btns">
        <button className="btn btn-glass" onClick={onTogglePublish}>
          {isPublished ? 'Dépublier' : 'Publier'}
        </button>
        <button className="btn btn-solid-white">Voir le site →</button>
      </div>
    </div>
  );
}