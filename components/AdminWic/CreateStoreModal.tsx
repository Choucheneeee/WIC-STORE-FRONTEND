"use client";
import { useState, useRef } from "react";
import { X, Upload, RefreshCw, Store, MapPin, Phone, Mail, Globe, Briefcase, FileText } from "lucide-react";

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStoreCreated: () => void; // refresh table
}

export default function CreateStoreModal({ isOpen, onClose, onStoreCreated }: CreateStoreModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    address: "",
    phone: "",
    email: "",
    website: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      address: "",
      phone: "",
      email: "",
      website: "",
    });
    setLogoFile(null);
    setLogoPreview(null);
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
      submitData.append("description", formData.description);
      submitData.append("category", formData.category);
      submitData.append("address", formData.address);
      submitData.append("phone", formData.phone);
      submitData.append("email", formData.email);
      submitData.append("website", formData.website);
      if (logoFile) submitData.append("logo", logoFile);

      const res = await fetch("/api/admin/stores", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: submitData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to create store");
      }

      resetForm();
      onStoreCreated();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="modal-container bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#1A4D8C]">Create New Store</h2>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-group">
                <label className="block text-sm font-medium text-[#334155] mb-1">Store Name *</label>
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                    placeholder="Fashion Hub"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="block text-sm font-medium text-[#334155] mb-1">Category *</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                    placeholder="Fashion, Electronics, etc."
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Description</label>
              <div className="relative">
                <FileText className="absolute left-3 top-4 text-gray-400 h-5 w-5" />
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="Brief description of the store..."
                />
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Address *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="123 Main St, City, Country"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="form-group">
                <label className="block text-sm font-medium text-[#334155] mb-1">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                    placeholder="+1 234 567 890"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="block text-sm font-medium text-[#334155] mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                    placeholder="contact@store.com"
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Website</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-[#1A4D8C] focus:border-[#1A4D8C]"
                  placeholder="https://store.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="block text-sm font-medium text-[#334155] mb-1">Store Logo</label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-[#1A4D8C] rounded-xl text-[#1A4D8C] hover:bg-blue-50 transition"
                >
                  <Upload className="h-5 w-5" /> Upload Logo
                </button>
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleLogoChange} className="hidden" />
                {logoPreview && (
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-50">
                    <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain" />
                    <button
                      type="button"
                      onClick={() => { setLogoFile(null); setLogoPreview(null); }}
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
                {loading ? "Creating..." : "Create Store"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}