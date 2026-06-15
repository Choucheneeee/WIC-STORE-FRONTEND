// components/store/Categories/CategoryPreview.tsx
interface Category {
  id: number;
  name: string;
  description?: string;
  products?: Array<{ id: number; name: string; price: number }>;
}

interface CategoryPreviewProps {
  category: Category;
  onBack: () => void;
  onEdit?: () => void;
}

export default function CategoryPreview({ category, onBack, onEdit }: CategoryPreviewProps) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <button className="btn-back-to-list" onClick={onBack}>← Retour</button>
        {onEdit && <button className="btn-edit" onClick={onEdit}>Modifier</button>}
      </div>
      <div className="preview-content">
        <h2>{category.name}</h2>
        {category.description && <p>{category.description}</p>}
        <h3>Produits associés ({category.products?.length || 0})</h3>
        <div className="related-products">
          {category.products?.map(p => <div key={p.id} className="related-product">{p.name} – {p.price} TND</div>)}
          {(!category.products || category.products.length === 0) && <p>Aucun produit dans cette catégorie.</p>}
        </div>
      </div>
    </div>
  );
}