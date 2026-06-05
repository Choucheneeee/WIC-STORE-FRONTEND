"use client";

import { useEffect, useState } from "react";
import { X, Plus } from "lucide-react";
import MemberCard from "./MemberCard";
import MemberForm from "./MemberForm";
import MemberPreview from "./MemberPreview";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3100";

interface MembersModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
}

export interface Member {
  id: number;
  user_id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  user_type: string;
  phone?: string;
  status: "active" | "inactive";
  created_at?: string;
}

export default function MembersModal({ isOpen, onClose, storeId }: MembersModalProps) {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "form" | "preview">("list");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setView("list");
    setSelectedMember(null);
    setEditingMember(null);
    setError(null);
    setSuccess(null);
  };

  const fetchMembers = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await fetch(`${API_URL}/api/stores/${storeId}/members`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to load members");
      }

      const data = await res.json();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMembers();
    } else {
      reset();
    }
  }, [isOpen, storeId]);

  // Send invitation by email
  const handleInvite = async (data: { email: string; role: Member["role"] }) => {
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication required");
      }

      const payload = {
        email: data.email.trim().toLowerCase(),
        role: data.role,
      };

      const res = await fetch(`${API_URL}/api/stores/${storeId}/members/invite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to send invitation");
      }

      setSuccess("Invitation sent successfully!");
      await fetchMembers();
      setView("list");
      setEditingMember(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete member
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this member?")) return;

    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await fetch(`${API_URL}/api/stores/${storeId}/members/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to delete member");
      }

      setSuccess("Member removed successfully");
      await fetchMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {view === "list" && "Team Members"}
            {view === "form" && (editingMember ? "Edit Member" : "Invite Member")}
            {view === "preview" && "Member Details"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-md p-3 mb-4">
              <p className="text-sm text-green-700">{success}</p>
            </div>
          )}

          {view === "list" && (
            <>
              <button
                onClick={() => {
                  setEditingMember(null);
                  setView("form");
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors mb-4"
              >
                <Plus size={18} />
                Invite Member
              </button>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-2 text-gray-500">Loading members...</p>
                </div>
              ) : members.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No members yet.</p>
                  <p className="text-sm mt-1">Invite team members to collaborate.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {members.map((member) => (
                    <MemberCard
                      key={member.id}
                      member={member}
                      onEdit={() => {
                        setEditingMember(member);
                        setView("form");
                      }}
                      onDelete={() => handleDelete(member.id)}
                      onPreview={() => {
                        setSelectedMember(member);
                        setView("preview");
                      }}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {view === "form" && (
            <MemberForm
              initialData={editingMember}
              onSubmit={handleInvite}
              onCancel={() => {
                setView("list");
                setEditingMember(null);
              }}
              submitting={submitting}
            />
          )}

          {view === "preview" && selectedMember && (
            <MemberPreview
              member={selectedMember}
              onBack={() => setView("list")}
              onEdit={() => {
                setEditingMember(selectedMember);
                setView("form");
              }}
            />
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}