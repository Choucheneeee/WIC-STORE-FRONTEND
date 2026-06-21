// components/store/PublishBanner.tsx
interface PublishBannerProps {
  isPublished: boolean;
  onTogglePublish: () => void;
  subdomain: string | null;
}

export default function PublishBanner({ isPublished, onTogglePublish, subdomain }: PublishBannerProps) {
  const handleViewSite = () => {
    if (!subdomain) return;
    
    const isDevelopment = process.env.NODE_ENV === 'development';
    let url: string;
    
    if (isDevelopment) {
      url = `http://${subdomain}.localhost:3000`;
    } else {
      url = `https://${subdomain}.wic-mobile.com`;
    }
    
    window.open(url, '_blank', 'noopener,noreferrer');
  };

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
        {isPublished && subdomain && (
          <button className="btn btn-solid-white" onClick={handleViewSite}>
            Voir le site →
          </button>
        )}
      </div>
    </div>
  );
}