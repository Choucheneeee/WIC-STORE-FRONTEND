// app/(main)/adminstore/dashboard/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLockClosed } from "react-icons/hi";
import { FaSave, FaEdit } from "react-icons/fa";

export default function ProfilePage() {
  // État pour les données utilisateur
  const [user, setUser] = useState({
    nom: "Karim",
    prenom: "Ben Salah",
    email: "karim.bensalah@example.com",
    telephone: "+216 98 765 432",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  // Simuler le chargement des données (à remplacer par un fetch réel)
  useEffect(() => {
    // Ici vous feriez un appel API pour récupérer les infos du user connecté
    // Exemple : fetch('/api/user').then(...)
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    // Appel API pour mettre à jour les infos
    try {
      // const res = await fetch('/api/user', { method: 'PUT', body: JSON.stringify(formData) })
      setMessage({ type: "success", text: "Informations mises à jour avec succès !" });
      setIsEditing(false);
      setUser(formData);
    } catch {
      setMessage({ type: "error", text: "Erreur lors de la mise à jour." });
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: "error", text: "Les nouveaux mots de passe ne correspondent pas." });
      return;
    }
    // Appel API pour changer le mot de passe
    try {
      // const res = await fetch('/api/user/password', { method: 'PUT', body: JSON.stringify(passwordData) })
      setMessage({ type: "success", text: "Mot de passe modifié avec succès !" });
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch {
      setMessage({ type: "error", text: "Erreur lors du changement de mot de passe." });
    }
  };

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen">
      <h1 className="text-3xl font-bold text-[#1A4D8C] mb-6">Mon Profil</h1>

      {/* Message de notification */}
      {message.text && (
        <div className={`mb-4 p-3 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-[#FF6B6B] border border-red-300'}`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale : Informations personnelles */}
        <div className="lg:col-span-2 space-y-6">
          {/* Carte informations personnelles */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-[#1A4D8C]">Informations personnelles</h2>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-[#1A4D8C] hover:text-blue-700 transition"
                >
                  <FaEdit /> Modifier
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setFormData(user);
                  }}
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  Annuler
                </button>
              )}
            </div>

            {!isEditing ? (
              // Affichage des informations
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <HiOutlineUser className="text-[#1A4D8C] text-xl" />
                  <div>
                    <p className="text-sm text-[#334155]">Nom complet</p>
                    <p className="font-medium">{user.prenom} {user.nom}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <HiOutlineMail className="text-[#1A4D8C] text-xl" />
                  <div>
                    <p className="text-sm text-[#334155]">Email</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <HiOutlinePhone className="text-[#1A4D8C] text-xl" />
                  <div>
                    <p className="text-sm text-[#334155]">Téléphone</p>
                    <p className="font-medium">{user.telephone}</p>
                  </div>
                </div>
              </div>
            ) : (
              // Formulaire d'édition
              <form onSubmit={handleSaveInfo} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[#334155] mb-1">Prénom</label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#334155] mb-1">Nom</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#334155] mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#334155] mb-1">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-[#1A4D8C] text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition"
                >
                  <FaSave /> Enregistrer
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Colonne latérale : Changer mot de passe */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-[#1A4D8C] mb-4">Changer le mot de passe</h2>
            <form onSubmit={handleSavePassword} className="space-y-4">
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="Mot de passe actuel"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className="pl-10 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                  required
                />
              </div>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Nouveau mot de passe"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className="pl-10 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                  required
                />
              </div>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirmer le nouveau"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className="pl-10 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-[#1A4D8C] outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#FF6B6B] text-white py-2 rounded-lg hover:bg-red-400 transition"
              >
                Mettre à jour
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}