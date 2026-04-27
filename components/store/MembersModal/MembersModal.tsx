// components/store/MembersModal/MembersModal.tsx
'use client';

import { useEffect, useState } from 'react';
import { X, Plus } from 'lucide-react';
import MemberCard from './MemberCard';
import MemberForm from './MemberForm';
import MemberPreview from './MemberPreview';



interface MembersModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  phone?: string;
  status: 'active' | 'inactive';
  created_at?: string;
}

export default function MembersModal({ isOpen, onClose, storeId }: MembersModalProps) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'form' | 'preview'>('list');
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchMembers();
    } else {
      reset();
    }
  }, [isOpen]);

  const fetchMembers = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/stores/${storeId}/members`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Erreur lors du chargement des membres');
      const data = await res.json();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const url = editingMember
        ? `/api/stores/${storeId}/members/${editingMember.id}`
        : `/api/stores/${storeId}/members`;
      const method = editingMember ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Erreur lors de la sauvegarde');
      await fetchMembers();
      setView('list');
      setEditingMember(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce membre ?')) return;
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await fetch(`/api/stores/${storeId}/members/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchMembers();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setView('list');
    setSelectedMember(null);
    setEditingMember(null);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container members-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Gestion des membres</h2>
          <button className="modal-close" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="modal-content">
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {view === 'list' && (
            <>
              <button className="add-member-btn" onClick={() => { setEditingMember(null); setView('form'); }}>
                <Plus size={18} /> Ajouter un membre
              </button>
              {loading ? (
                <div className="members-skeleton">
                  {[1,2,3].map(i => <div key={i} className="skeleton-member-card" />)}
                </div>
              ) : members.length === 0 ? (
                <div className="empty-state">
                  <p>Aucun membre.</p>
                  <p className="empty-hint">Cliquez sur "Ajouter un membre" pour commencer.</p>
                </div>
              ) : (
                <div className="members-list">
                  {members.map(member => (
                    <MemberCard
                      key={member.id}
                      member={member}
                      onEdit={() => { setEditingMember(member); setView('form'); }}
                      onDelete={() => handleDelete(member.id)}
                      onPreview={() => { setSelectedMember(member); setView('preview'); }}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {view === 'form' && (
            <MemberForm
              initialData={editingMember}
              onSubmit={handleSubmit}
              onCancel={() => setView('list')}
              submitting={submitting}
            />
          )}

          {view === 'preview' && selectedMember && (
            <MemberPreview
              member={selectedMember}
              onBack={() => setView('list')}
              onEdit={() => { setEditingMember(selectedMember); setView('form'); }}
            />
          )}
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>
  );
}

<style>{`
/* Members Modal specific styles */
.members-modal .modal-container {
  max-width: 800px;
  width: 90vw;
  height: auto;
  max-height: 85vh;
}

.add-member-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #1A4D8C;
  color: white;
  border: none;
  border-radius: 40px;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  margin-bottom: 1.5rem;
}
.add-member-btn:hover {
  background: #0e3a6b;
}

.member-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 0.75rem;
}
.member-card:hover {
  border-color: #1A4D8C;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.member-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1A4D8C, #2563A8);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
}
.member-info {
  flex: 1;
}
.member-info h4 {
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}
.member-details {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: 0.7rem;
  color: #64748b;
}
.member-details span {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
}
.member-status {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  margin-top: 0.25rem;
}
.member-status.active {
  background: #dcfce7;
  color: #15803d;
}
.member-status.inactive {
  background: #fee2e2;
  color: #b91c1c;
}
.member-actions {
  display: flex;
  gap: 0.5rem;
}
.member-preview .member-avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1A4D8C, #2563A8);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 auto 1rem;
}
.members-skeleton .skeleton-member-card {
  background: #f1f5f9;
  border-radius: 16px;
  height: 80px;
  margin-bottom: 0.75rem;
  animation: pulse 1.5s infinite;
}
  `}</style>