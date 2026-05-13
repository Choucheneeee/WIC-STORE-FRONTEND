// components/store/Members/MemberCard.tsx
import { Edit, Trash2, Mail, Phone, Shield } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string;
  status: 'active' | 'inactive';
}

interface MemberCardProps {
  member: Member;
  onEdit: () => void;
  onDelete: () => void;
  onPreview?: () => void;
}

export default function MemberCard({ member, onEdit, onDelete, onPreview }: MemberCardProps) {
  return (
    <div className="member-card" onClick={onPreview}>
      <div className="member-avatar">
        {member.name.charAt(0).toUpperCase()}
      </div>
      <div className="member-info">
        <h4>{member.name}</h4>
        <div className="member-details">
          <span><Mail size={12} /> {member.email}</span>
          {member.phone && <span><Phone size={12} /> {member.phone}</span>}
          <span><Shield size={12} /> {member.role}</span>
        </div>
        <span className={`member-status ${member.status}`}>
          {member.status === 'active' ? 'Actif' : 'Inactif'}
        </span>
      </div>
      <div className="member-actions" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn edit" onClick={onEdit}><Edit size={16} /></button>
        <button className="icon-btn delete" onClick={onDelete}><Trash2 size={16} /></button>
      </div>
    </div>
  );
}