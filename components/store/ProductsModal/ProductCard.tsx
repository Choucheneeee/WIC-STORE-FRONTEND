// components/store/Products/ProductCard.tsx
import { Edit, Trash2 } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string | null;
}

interface ProductCardProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  onPreview?: () => void;
}

export default function ProductCard({ product, onEdit, onDelete, onPreview }: ProductCardProps) {
  return (
    <div className="product-card" onClick={onPreview}>
      {product.image && (
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
      )}
      <div className="product-info">
        <h4>{product.name}</h4>
        <div className="product-meta">
          <span className="price">{product.price.toFixed(2)} TND</span>
          <span className={`stock ${product.stock <= 0 ? 'out' : product.stock < 5 ? 'low' : ''}`}>
            Stock: {product.stock}
          </span>
        </div>
      </div>
      <div className="product-actions" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn edit" onClick={onEdit}><Edit size={16} /></button>
        <button className="icon-btn delete" onClick={onDelete}><Trash2 size={16} /></button>
      </div>
    </div>
  );
}