// components/store/Products/ProductPreview.tsx
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  image: string | null;
  description?: string;
  created_at?: string;
  category?: { id: number; name: string };
}

interface ProductPreviewProps {
  product: Product;
  onBack: () => void;
  onEdit?: () => void;
}

export default function ProductPreview({ product, onBack, onEdit }: ProductPreviewProps) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <button className="btn-back-to-list" onClick={onBack}>← Retour</button>
        {onEdit && <button className="btn-edit" onClick={onEdit}>Modifier</button>}
      </div>
      <div className="preview-content">
        {product.image && <img src={product.image} alt={product.name} className="preview-image" />}
        <h2>{product.name}</h2>
        <div className="preview-meta">
          <span className="price">{product.price.toFixed(2)} TND</span>
          <span className="stock">Stock: {product.stock}</span>
          {product.category && <span className="category">Catégorie: {product.category.name}</span>}
        </div>
        {product.description && <p className="description">{product.description}</p>}
        <small>Créé le: {new Date(product.created_at!).toLocaleDateString()}</small>
      </div>
    </div>
  );
}