// components/store/Members/MemberPreview.tsx
import { Mail, Phone, Shield, Calendar } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string;
  status: 'active' | 'inactive';
  created_at?: string;
}

interface MemberPreviewProps {
  member: Member;
  onBack: () => void;
  onEdit?: () => void;
}

export default function MemberPreview({ member, onBack, onEdit }: MemberPreviewProps) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <button className="btn-back-to-list" onClick={onBack}>← Retour</button>
        {onEdit && <button className="btn-edit" onClick={onEdit}>Modifier</button>}
      </div>
      <div className="preview-content member-preview">
        <div className="member-avatar-large">
          {member.name.charAt(0).toUpperCase()}
        </div>
        <h2>{member.name}</h2>
        <div className="preview-details">
          <p><Mail size={14} /> {member.email}</p>
          {member.phone && <p><Phone size={14} /> {member.phone}</p>}
          <p><Shield size={14} /> Rôle : {member.role}</p>
          <p>Statut : <span className={`member-status ${member.status}`}>
            {member.status === 'active' ? 'Actif' : 'Inactif'}
          </span></p>
          {member.created_at && <p><Calendar size={14} /> Membre depuis : {new Date(member.created_at).toLocaleDateString()}</p>}
        </div>
      </div>
    </div>
  );
}