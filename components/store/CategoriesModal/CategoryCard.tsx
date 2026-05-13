// components/store/Categories/CategoryCard.tsx
import { Edit, Trash2 } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description?: string;
  product_count?: number;
}

interface CategoryCardProps {
  category: Category;
  onEdit: () => void;
  onDelete: () => void;
  onPreview?: () => void;
}

export default function CategoryCard({ category, onEdit, onDelete, onPreview }: CategoryCardProps) {
  return (
    <div className="category-card" onClick={onPreview}>
      <div className="category-info">
        <h4>{category.name}</h4>
        {category.description && <p>{category.description}</p>}
        {category.product_count !== undefined && <span className="product-count">{category.product_count} produit(s)</span>}
      </div>
      <div className="category-actions" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn edit" onClick={onEdit}><Edit size={16} /></button>
        <button className="icon-btn delete" onClick={onDelete}><Trash2 size={16} /></button>
      </div>
    </div>
  );
}