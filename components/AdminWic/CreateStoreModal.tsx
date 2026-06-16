"use client";
import { useState, useEffect } from "react";
import { X, RefreshCw, Store, MapPin, Phone, FileText, Tag, User } from "lucide-react";

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStoreCreated: () => void;
}

interface Category { id: number; nom: string; }
interface AdminOption { id: number; name: string | null; email: string; }

export default function CreateStoreModal({ isOpen, onClose, onStoreCreated }: CreateStoreModalProps) {
  // ── Form state — only fields that exist in the Store table ──────────────────
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    ville: "",
    description: "",
    categorie_id: "",
    owner_user_id: "",
  });

  const [categories,   setCategories]   = useState<Category[]>([]);
  const [admins,       setAdmins]       = useState<AdminOption[]>([]);
  const [loadingOpts,  setLoadingOpts]  = useState(false);
  const [submitting,   setSubmitting]   = useState(false);
  const [error,        setError]        = useState<string | null>(null);

  // ── Load categories + admins when modal opens ──────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setLoadingOpts(true);

    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch("/api/admin/categories", { headers }).then(r => r.json()),
      fetch("/api/admin/store-admins",  { headers }).then(r => r.json()),
    ])
      .then(([catData, adminData]) => {
        setCategories(Array.isArray(catData.data) ? catData.data : []);
        // store-admins returns a plain array (not wrapped in .data)
        const adminsArr = Array.isArray(adminData) ? adminData : (adminData.data ?? []);
        setAdmins(adminsArr.map((a: any) => ({ id: a.id, name: a.name, email: a.email })));
      })
      .catch(() => setError("Failed to load form options"))
      .finally(() => setLoadingOpts(false));
  }, [isOpen]);

  const reset = () => {
    setForm({ name: "", address: "", phone: "", ville: "", description: "", categorie_id: "", owner_user_id: "" });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.categorie_id) { setError("Please select a category"); return; }
    if (!form.owner_user_id) { setError("Please select an owner"); return; }

    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/admin/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name:          form.name.trim(),
          address:       form.address.trim(),
          phone:         form.phone.trim() || null,
          ville:         form.ville.trim() || null,
          description:   form.description.trim() || null,
          categorie_id:  Number(form.categorie_id),
          owner_user_id: Number(form.owner_user_id),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create store");

      reset();
      onStoreCreated();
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
        className="bg-white rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">Create New Store</h2>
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

            {/* Store name */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Store Name *</label>
              <div className="relative">
                <Store className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="My Coffee Shop"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Address *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                  placeholder="123 Main Street"
                />
              </div>
            </div>

            {/* Ville + Phone (two column) */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1">City / Ville</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    value={form.ville}
                    onChange={e => setForm({ ...form, ville: e.target.value })}
                    className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                    placeholder="Tunis"
                  />
                </div>
              </div>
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
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Description</label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 text-gray-400 h-4 w-4" />
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none resize-none"
                  placeholder="Brief store description…"
                />
              </div>
            </div>

            {/* Category dropdown */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Category *</label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  required
                  value={form.categorie_id}
                  onChange={e => setForm({ ...form, categorie_id: e.target.value })}
                  disabled={loadingOpts}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none bg-white"
                >
                  <option value="">{loadingOpts ? "Loading…" : "Select a category"}</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.nom}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Owner (admin) dropdown */}
            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1">Owner (Store Admin) *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  required
                  value={form.owner_user_id}
                  onChange={e => setForm({ ...form, owner_user_id: e.target.value })}
                  disabled={loadingOpts}
                  className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none bg-white"
                >
                  <option value="">{loadingOpts ? "Loading…" : "Select an owner"}</option>
                  {admins.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.name ?? a.email}
                    </option>
                  ))}
                </select>
              </div>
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
                disabled={submitting || loadingOpts}
                className="px-4 py-2 bg-[#1A4D8C] text-white rounded-xl text-sm font-semibold hover:bg-[#143D70] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {submitting && <RefreshCw className="h-4 w-4 animate-spin" />}
                {submitting ? "Creating…" : "Create Store"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
