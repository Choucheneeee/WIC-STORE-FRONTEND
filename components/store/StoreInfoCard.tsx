// components/store/StoreInfoCard.tsx
interface StoreInfoCardProps {
  storeData: any;
  loading: boolean;
  error: string | null;
}

export default function StoreInfoCard({ storeData, loading, error }: StoreInfoCardProps) {
  if (loading) {
    return (
      <div className="store-info-card" style={{ justifyContent: 'center' }}>
        <div className="sk sk-title" style={{ width: '200px', height: '20px', background: '#E2E8F0', borderRadius: '8px' }} />
      </div>
    );
  }
  if (error) {
    return (
      <div className="store-info-card" style={{ background: '#FEF2F2', borderColor: '#FCA5A5' }}>
        <span>❌ {error}</span>
      </div>
    );
  }
  return (
    <div className="store-info-card">
      <div className="store-info-left">
        <div className="store-badge">🏪</div>
        <div className="store-details">
          <h2>{storeData.name}</h2>
          <p>{storeData.description || 'Aucune description'}</p>
        </div>
      </div>
      <div className="store-meta">
        <span>📞 {storeData.phone || '—'}</span>
        <span>📍 {storeData.address || ''} {storeData.ville || ''}</span>
        {storeData.categorie && <span>📂 {storeData.categorie.name}</span>}
        <span className={storeData.is_active ? 't-up' : 't-warn'}>
          {storeData.is_active ? '✓ Actif' : '✗ Inactif'}
        </span>
      </div>
    </div>
  );
}