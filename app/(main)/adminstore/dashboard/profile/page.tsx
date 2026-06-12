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
  <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] p-6">

    {/* Title */}
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold text-white">
        Mon Profil
      </h1>

      <p className="text-blue-100 mt-2">
        Gérez vos informations personnelles et votre sécurité.
      </p>
    </div>

    {/* Message */}
    {message.text && (
      <div
        className={`mb-6 p-4 rounded-2xl backdrop-blur-md border shadow-lg ${
          message.type === "success"
            ? "bg-green-500/20 text-green-100 border-green-300/30"
            : "bg-red-500/20 text-red-100 border-red-300/30"
        }`}
      >
        {message.text}
      </div>
    )}

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* LEFT */}
      <div className="lg:col-span-2">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white">
              Informations personnelles
            </h2>

            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-blue-100 hover:text-white transition"
              >
                <FaEdit />
                Modifier
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsEditing(false);
                  setFormData(user);
                }}
                className="text-red-200 hover:text-red-100 transition"
              >
                Annuler
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="space-y-6">

              <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10">
                <HiOutlineUser className="text-3xl text-blue-200" />

                <div>
                  <p className="text-sm text-blue-100">
                    Nom complet
                  </p>

                  <p className="text-white text-lg font-semibold">
                    {user.prenom} {user.nom}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10">
                <HiOutlineMail className="text-3xl text-blue-200" />

                <div>
                  <p className="text-sm text-blue-100">
                    Email
                  </p>

                  <p className="text-white text-lg font-semibold">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10">
                <HiOutlinePhone className="text-3xl text-blue-200" />

                <div>
                  <p className="text-sm text-blue-100">
                    Téléphone
                  </p>

                  <p className="text-white text-lg font-semibold">
                    {user.telephone}
                  </p>
                </div>
              </div>

            </div>
          ) : (
            <form onSubmit={handleSaveInfo} className="space-y-5">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                  <label className="block text-blue-100 mb-2">
                    Prénom
                  </label>

                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-blue-100 mb-2">
                    Nom
                  </label>

                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
                  />
                </div>

              </div>

              <div>
                <label className="block text-blue-100 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
                />
              </div>

              <div>
                <label className="block text-blue-100 mb-2">
                  Téléphone
                </label>

                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleInputChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                <FaSave />
                Enregistrer
              </button>

            </form>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

          <h2 className="text-2xl font-bold text-white mb-6">
            Changer le mot de passe
          </h2>

          <form onSubmit={handleSavePassword} className="space-y-5">

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100" />

              <input
                type="password"
                name="currentPassword"
                placeholder="Mot de passe actuel"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
              />
            </div>

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100" />

              <input
                type="password"
                name="newPassword"
                placeholder="Nouveau mot de passe"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
              />
            </div>

            <div className="relative">
              <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100" />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirmer le mot de passe"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-gray-300 focus:ring-4 focus:ring-blue-300/30 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#FF6B6B] to-red-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition"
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