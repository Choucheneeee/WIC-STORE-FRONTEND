"use client";
import { useState } from "react";
import { X, RefreshCw, User, Mail, Lock, Phone } from "lucide-react";

interface AddAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminAdded: () => void;
}

export default function AddAdminModal({ isOpen, onClose, onAdminAdded }: AddAdminModalProps) {
  // ── Form state — only fields that exist in User + AdminStore tables ──────────
  // User:       name, email, password  (role is always STORE_ADMIN, user_type always adminstore)
  // AdminStore: phone  (nom/prenom split from name)
  const [form, setForm] = useState({
    name:     "",
    email:    "",
    password: "",
    phone:    "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  const reset = () => {
    setForm({ name: "", email: "", password: "", phone: "" });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Not authenticated");

      // Backend expects multipart/form-data (upload middleware is present)
      const body = new FormData();
      body.append("name",     form.name.trim());
      body.append("email",    form.email.trim());
      body.append("password", form.password);
      body.append("role",     "store_admin");   // always store_admin — no super_admin
      body.append("phone",    form.phone.trim());

      const res = await fetch("/api/admin/store-admins", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add admin");

      reset();
      onAdminAdded();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">Add Store Admin</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl mb-4 flex justify-between items-start gap-2">
              <span className="text-sm">{error}</span>
              <button onClick={() => setError(null)} className="text-red-500 flex-shrink-0">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full name */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="password"
                  minLength={6}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="Min 6 characters"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="+216 XX XXX XXX"
                />
              </div>
            </div>

            {/* Role — read-only display, not a dropdown. super_admin removed. */}
            <div className="flex items-center gap-2 px-3 py-2.5 bg-[#EBF2FC] rounded-xl">
              <span className="text-xs text-[#1A4D8C] font-semibold">Role:</span>
              <span className="text-xs text-[#1A4D8C]">Store Admin (fixed)</span>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => { reset(); onClose(); }}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm text-[#334155] hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-[#1A4D8C] text-white rounded-xl text-sm font-semibold hover:bg-[#143D70] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {submitting && <RefreshCw className="h-4 w-4 animate-spin" />}
                {submitting ? "Adding…" : "Add Admin"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
