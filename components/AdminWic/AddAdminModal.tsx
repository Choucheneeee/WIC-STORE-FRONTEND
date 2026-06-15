"use client";
import { useState, useRef } from "react";
import { X, Upload, RefreshCw, User, Mail, Lock, Briefcase } from "lucide-react";

interface AddAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminAdded: () => void; // refresh table
}

export default function AddAdminModal({ isOpen, onClose, onAdminAdded }: AddAdminModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "store_admin",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", password: "", role: "store_admin" });
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Not authenticated");

      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("email", formData.email);
      submitData.append("password", formData.password);
      submitData.append("role", formData.role);
      if (imageFile) submitData.append("image", imageFile);

      const res = await fetch("/api/admin/store-admins", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: submitData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to add admin");
      }

      resetForm();
      onAdminAdded(); // refresh table
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="modal-container bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">Add Store Admin</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <div className="modal-content p-5">
          {error && (
            <div className="error-banner bg-red-50 text-red-700 p-3 rounded-xl mb-4 flex justify-between items-center">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="text-red-700">✕</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Role</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C] bg-white"
                >
                  <option value="store_admin">Store Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Profile Image</label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-[#1A4D8C] rounded-xl text-[#1A4D8C] hover:bg-blue-50 transition"
                >
                  <Upload className="h-5 w-5" /> Upload
                </button>
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                {imagePreview && (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => { setImageFile(null); setImagePreview(null); }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >✕</button>
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions flex justify-end gap-3 pt-4">
              <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-xl text-[#334155] hover:bg-gray-50 transition">
                Cancel
              </button>
              <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : null}
                {loading ? "Adding..." : "Add Admin"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}