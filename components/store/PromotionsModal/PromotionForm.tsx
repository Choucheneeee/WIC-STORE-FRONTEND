// components/store/Promotions/PromotionForm.tsx
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface PromotionFormProps {
  initialData?: any;
  products: Array<{ id: number; name: string }>;
  categories: Array<{ id: number; name: string }>;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
}

export default function PromotionForm({ initialData, products, categories, onSubmit, onCancel, submitting }: PromotionFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    type: initialData?.type || 'percentage',
    value: initialData?.value || 0,
    applies_to: initialData?.applies_to || 'all',
    product_ids: initialData?.product_ids || [],
    category_ids: initialData?.category_ids || [],
    start_date: initialData?.start_date?.slice(0, 16) || '',
    end_date: initialData?.end_date?.slice(0, 16) || '',
    usage_limit: initialData?.usage_limit || '',
    is_active: initialData?.is_active ?? true,
  });

  const handleChange = (field: string, value: any) => setFormData({ ...formData, [field]: value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="promotion-form">
      <div className="form-group"><label>Nom *</label><input type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} required /></div>
      <div className="form-row">
        <div className="form-group"><label>Type</label><select value={formData.type} onChange={(e) => handleChange('type', e.target.value)}><option value="percentage">Pourcentage</option><option value="fixed">Montant fixe</option></select></div>
        <div className="form-group"><label>Valeur *</label><input type="number" step={formData.type === 'percentage' ? 1 : 0.01} value={formData.value} onChange={(e) => handleChange('value', parseFloat(e.target.value))} required /></div>
      </div>
      <div className="form-group"><label>Appliquer à</label><select value={formData.applies_to} onChange={(e) => handleChange('applies_to', e.target.value)}><option value="all">Tous les produits</option><option value="specific_products">Produits spécifiques</option><option value="specific_categories">Catégories spécifiques</option></select></div>
      {formData.applies_to === 'specific_products' && <div className="checkbox-group">{products.map(p => <label key={p.id}><input type="checkbox" checked={formData.product_ids.includes(p.id)} onChange={(e) => handleChange('product_ids', e.target.checked ? [...formData.product_ids, p.id] : formData.product_ids.filter((id: number) => id !== p.id))} /> {p.name}</label>)}</div>}
      {formData.applies_to === 'specific_categories' && <div className="checkbox-group">{categories.map(c => <label key={c.id}><input type="checkbox" checked={formData.category_ids.includes(c.id)} onChange={(e) => handleChange('category_ids', e.target.checked ? [...formData.category_ids, c.id] : formData.category_ids.filter((id: number) => id !== c.id))} /> {c.name}</label>)}</div>}
      <div className="form-row">
        <div className="form-group"><label>Date de début</label><input type="datetime-local" value={formData.start_date} onChange={(e) => handleChange('start_date', e.target.value)} required /></div>
        <div className="form-group"><label>Date de fin</label><input type="datetime-local" value={formData.end_date} onChange={(e) => handleChange('end_date', e.target.value)} required /></div>
      </div>
      <div className="form-row">
        <div className="form-group"><label>Limite d'utilisation</label><input type="number" value={formData.usage_limit} onChange={(e) => handleChange('usage_limit', e.target.value)} placeholder="Illimité" /></div>
        <div className="form-group"><label><input type="checkbox" checked={formData.is_active} onChange={(e) => handleChange('is_active', e.target.checked)} /> Active</label></div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn-confirm" disabled={submitting}>{submitting ? <RefreshCw size={16} className="spin" /> : null}{initialData?.id ? 'Mettre à jour' : 'Ajouter'}</button>
      </div>
    </form>
  );
}