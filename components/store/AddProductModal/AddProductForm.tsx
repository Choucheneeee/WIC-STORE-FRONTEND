// components/store/Products/AddProductForm.tsx
import { useState, useRef } from 'react';
import { Upload, RefreshCw, ChevronDown } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface AddProductFormProps {
  initialData?: { id?: number; name: string; price: number; stock: number; image?: string | null; description?: string; category_id?: number };
  categories: Category[];
  onSubmit: (formData: FormData) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
}

export default function AddProductForm({ initialData, categories, onSubmit, onCancel, submitting }: AddProductFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [price, setPrice] = useState(initialData?.price?.toString() || '');
  const [stock, setStock] = useState(initialData?.stock?.toString() || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.category_id?.toString() || (categories.length > 0 ? categories[0].id.toString() : ''));
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('stock', stock);
    formData.append('description', description);
    if (categoryId) formData.append('categoryId', categoryId);
    if (imageFile) formData.append('image', imageFile);
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label>Nom *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="form-row">
        <div className="form-group"><label>Prix (TND) *</label><input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required /></div>
        <div className="form-group"><label>Stock *</label><input type="number" step="1" value={stock} onChange={(e) => setStock(e.target.value)} required /></div>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
      </div>
      <div className="form-group">
        <label>Catégorie *</label>
        <div className="select-wrapper">
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown size={18} className="select-chevron" />
        </div>
      </div>
      <div className="form-group">
        <label>Image</label>
        <button type="button" className="upload-btn" onClick={() => fileInputRef.current?.click()}><Upload size={16} /> Choisir une image</button>
        <input type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} style={{ display: 'none' }} />
        {imagePreview && <div className="image-preview"><img src={imagePreview} alt="Aperçu" /><button type="button" className="remove-image" onClick={() => { setImageFile(null); setImagePreview(null); }}>✕</button></div>}
      </div>
      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn-confirm" disabled={submitting}>{submitting ? <RefreshCw size={16} className="spin" /> : null}{initialData?.id ? 'Mettre à jour' : 'Ajouter'}</button>
      </div>
    </form>
  );
}