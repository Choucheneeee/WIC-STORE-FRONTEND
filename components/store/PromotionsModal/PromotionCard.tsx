// components/store/Promotions/PromotionCard.tsx
import { Edit, Trash2, Calendar } from 'lucide-react';

interface Promotion {
  id: number;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  applies_to: 'all' | 'specific_products' | 'specific_categories';
  start_date: string;
  end_date: string;
  is_active: boolean;
}

interface PromotionCardProps {
  promotion: Promotion;
  onEdit: () => void;
  onDelete: () => void;
  onPreview?: () => void;
}

export default function PromotionCard({ promotion, onEdit, onDelete, onPreview }: PromotionCardProps) {
  return (
    <div className={`promotion-card ${!promotion.is_active ? 'inactive' : ''}`} onClick={onPreview}>
      <div className="promotion-info">
        <div className="promotion-header">
          <h4>{promotion.name}</h4>
          <span className={`promo-badge ${promotion.type}`}>{promotion.type === 'percentage' ? `${promotion.value}%` : `${promotion.value} TND`}</span>
        </div>
        <div className="promotion-details">
          <span><Calendar size={12} /> {new Date(promotion.start_date).toLocaleDateString()} → {new Date(promotion.end_date).toLocaleDateString()}</span>
          <span>{promotion.applies_to === 'all' ? 'Tous les produits' : promotion.applies_to === 'specific_products' ? 'Produits spécifiques' : 'Catégories spécifiques'}</span>
        </div>
      </div>
      <div className="promotion-actions" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn edit" onClick={onEdit}><Edit size={16} /></button>
        <button className="icon-btn delete" onClick={onDelete}><Trash2 size={16} /></button>
      </div>
    </div>
  );
}