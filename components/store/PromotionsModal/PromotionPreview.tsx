// components/store/Promotions/PromotionPreview.tsx
import { Calendar, Tag, ShoppingBag, Layers } from 'lucide-react';

interface Promotion {
  id: number;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  applies_to: 'all' | 'specific_products' | 'specific_categories';
  start_date: string;
  end_date: string;
  usage_limit?: number;
  is_active: boolean;
}

interface PromotionPreviewProps {
  promotion: Promotion;
  onBack: () => void;
  onEdit?: () => void;
}

export default function PromotionPreview({ promotion, onBack, onEdit }: PromotionPreviewProps) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <button className="btn-back-to-list" onClick={onBack}>← Retour</button>
        {onEdit && <button className="btn-edit" onClick={onEdit}>Modifier</button>}
      </div>
      <div className="preview-content">
        <h2>{promotion.name}</h2>
        <div className="preview-badge"><span className={`promo-badge ${promotion.type}`}>{promotion.type === 'percentage' ? `${promotion.value}%` : `${promotion.value} TND`}</span></div>
        <div className="preview-details">
          <p><Calendar size={14} /> Du {new Date(promotion.start_date).toLocaleString()} au {new Date(promotion.end_date).toLocaleString()}</p>
          <p>{promotion.applies_to === 'all' ? <Tag size={14} /> : promotion.applies_to === 'specific_products' ? <ShoppingBag size={14} /> : <Layers size={14} />} {promotion.applies_to === 'all' ? 'Applicable à tous les produits' : promotion.applies_to === 'specific_products' ? 'Applicable à certains produits' : 'Applicable à certaines catégories'}</p>
          {promotion.usage_limit && <p>🔁 Limité à {promotion.usage_limit} utilisation(s)</p>}
          <p>Statut: {promotion.is_active ? <span className="status-active">Actif</span> : <span className="status-inactive">Inactif</span>}</p>
        </div>
      </div>
    </div>
  );
}