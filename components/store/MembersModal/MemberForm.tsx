// components/store/Members/MemberForm.tsx
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface MemberFormProps {
  initialData?: {
    id?: number;
    name: string;
    email: string;
    role: string;
    phone?: string;
    status: 'active' | 'inactive';
  };
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
}

export default function MemberForm({ initialData, onSubmit, onCancel, submitting }: MemberFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [role, setRole] = useState(initialData?.role || 'editor');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [status, setStatus] = useState(initialData?.status || 'active');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ name, email, role, phone, status });
  };

  return (
    <form onSubmit={handleSubmit} className="member-form">
      <div className="form-group">
        <label>Nom complet *</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div className="form-group">
        <label>Email *</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Rôle *</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="admin">Administrateur</option>
            <option value="editor">Éditeur</option>
            <option value="viewer">Visualisateur</option>
          </select>
        </div>
        <div className="form-group">
          <label>Téléphone</label>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label>Statut</label>
        <select value={status} onChange={e => setStatus(e.target.value as 'active' | 'inactive')}>
          <option value="active">Actif</option>
          <option value="inactive">Inactif</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn-confirm" disabled={submitting}>
          {submitting ? <RefreshCw size={16} className="spin" /> : null}
          {initialData?.id ? 'Mettre à jour' : 'Ajouter'}
        </button>
      </div>
    </form>
  );
}