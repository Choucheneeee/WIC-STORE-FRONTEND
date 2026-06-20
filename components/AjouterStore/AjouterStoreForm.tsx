"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Store, MapPin, Phone, FileText, ChevronRight, Globe, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const BACKEND_URL = process.env.BACKEND_URL || 'http://node_app:9876';

interface Category {
  id: number;
  nom: string;
}

const StoreForm: React.FC = () => {
  const { token, user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    ville: "",
    description: "",
    phone: "",
    categorie_id: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`/api/categories`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error(error);
        setMessage("Impossible de charger les catégories.");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    if (!user || !token) {
      setMessage("Vous devez être connecté pour créer un store.");
      setIsSubmitting(false);
      return;
    }

    // Prepare payload – backend will find adminstore_id from token
    const payload = {
      name: formData.name,
      address: formData.address,
      ville: formData.ville,
      description: formData.description,
      phone: formData.phone,
      categorie_id: parseInt(formData.categorie_id, 10),
    };

    try {
      const response = await fetch("/api/stores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || data.error || `HTTP error ${response.status}`);
      }

      setMessage(data.message || "Store créé avec succès !");
      // Reset form
      setFormData({
        name: "",
        address: "",
        ville: "",
        description: "",
        phone: "",
        categorie_id: "",
      });
    } catch (error: any) {
      setMessage(error.message || "Erreur serveur ❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { id: 1, label: "Informations de base" },
    { id: 2, label: "Localisation" },
    { id: 3, label: "Catégorie" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Side: Steps & Illustration */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#1A4D8C] to-blue-700 flex items-center justify-center">
                  <Store className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">WIC-STORE</h1>
                  <p className="text-sm text-gray-500">Create a new store</p>
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center gap-4">
                    <div className={
                      index === 0
                        ? "h-10 w-10 rounded-full border-2 border-[#1A4D8C] bg-[#1A4D8C] flex items-center justify-center font-semibold text-white"
                        : "h-10 w-10 rounded-full border-2 border-gray-200 bg-gray-100 flex items-center justify-center font-semibold text-gray-500"
                    }>
                      {index === 0 ? <CheckCircle2 className="h-5 w-5" /> : step.id}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{step.label}</span>
                  </div>
                ))}
              </div>

              {/* Mini store preview */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <div className="text-center">
                  <Store className="h-12 w-12 text-[#1A4D8C] mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900">{formData.name || "Mon Nouveau Store"}</h3>
                  <p className="text-sm text-gray-500 mt-1">{formData.ville || "Votre ville"}</p>
                  <div className="mt-4 bg-white rounded-xl p-3 border border-blue-200">
                    <p className="text-xs text-gray-600">{formData.description || "Description du store..."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Créer votre Store</h2>
                <p className="text-gray-500 mt-2">Remplissez les informations ci-dessous pour créer votre nouveau store.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Store Name & Description */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Nom du store</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Store className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Nom du store"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <div className="relative">
                      <div className="absolute top-3.5 left-4 pointer-events-none">
                        <FileText className="h-5 w-5 text-gray-400" />
                      </div>
                      <textarea
                        name="description"
                        placeholder="Décrivez votre store..."
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300 resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Adresse</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="address"
                        placeholder="123 Rue Example"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Ville</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Globe className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="ville"
                        placeholder="Paris"
                        value={formData.ville}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Téléphone</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Catégorie du store</label>
                  <div className="relative">
                    <select
                      name="categorie_id"
                      value={formData.categorie_id}
                      onChange={handleChange}
                      required
                      disabled={loadingCategories}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-4 pr-12 text-gray-900 outline-none transition-all focus:border-[#1A4D8C] focus:ring-4 focus:ring-[#1A4D8C]/10 hover:border-gray-300 appearance-none cursor-pointer"
                    >
                      <option value="">Sélectionnez une catégorie</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.nom}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <ChevronRight className="h-5 w-5 text-gray-400 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Message */}
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl p-4 text-sm ${
                      message.includes("succès") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                    }`}
                  >
                    {message}
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loadingCategories || isSubmitting}
                  className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1A4D8C] to-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:from-blue-700 hover:to-[#1A4D8C] hover:shadow-xl hover:shadow-blue-500/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Création en cours...
                    </>
                  ) : (
                    "Créer le store"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreForm;
