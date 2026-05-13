// components/store/Categories/CategoryForm.tsx
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface CategoryFormProps {
  initialData?: { id?: number; name: string; description?: string };
  onSubmit: (data: { name: string; description?: string }) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
}

export default function CategoryForm({ initialData, onSubmit, onCancel, submitting }: CategoryFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ name, description: description || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="category-form">
      <div className="form-group"><label>Nom *</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div className="form-group"><label>Description</label><textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} /></div>
      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn-confirm" disabled={submitting}>{submitting ? <RefreshCw size={16} className="spin" /> : null}{initialData?.id ? 'Mettre à jour' : 'Ajouter'}</button>
      </div>
    </form>
  );
}