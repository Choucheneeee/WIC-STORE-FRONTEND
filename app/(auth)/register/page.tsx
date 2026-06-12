"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
  HiOutlinePhone,
} from "react-icons/hi";

export default function RegisterPage() {
  const { register } = useAuth();

  const [name, setName] = useState("");       // → nom  (sent as "name" to backend)
  const [prenom, setPrenom] = useState("");   // → prenom
  const [tel, setTel] = useState("");         // → phone (mapped below)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (!name || !prenom || !tel || !email || !password || !confirmPassword) {
      setError("Veuillez remplir tous les champs");
      return;
    }
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setLoading(true);
    try {
      // AuthContext.register() calls the backend directly, stores the token,
      // sets the user in context and redirects to the dashboard automatically.
      // The backend expects: { name, prenom, phone, email, password }
      await register({
        name,       // backend maps to AdminStore.nom
        prenom,     // backend maps to AdminStore.prenom
        phone: tel, // backend maps to AdminStore.phone
        email,
        password,
      });
      // No redirect needed here — AuthContext.register() calls redirectByRole()
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB]">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10 relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10" />
        <div className="absolute w-96 h-96 bg-red-500/20 rounded-full blur-3xl bottom-10 right-10" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <img
            src="/logo-wicstore.jpg"
            alt="WIC-STORE"
            className="w-[420px] object-contain mb-6"
          />
          <h1 className="text-5xl font-extrabold text-white tracking-wide">
            WIC-STORE
          </h1>
          <p className="mt-4 text-lg text-blue-100 max-w-md leading-relaxed">
            Plateforme E-Commerce Universelle moderne pour gérer vos magasins,
            commandes et utilisateurs facilement.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-6">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20"
        >
          {/* Nom */}
          <div className="relative mb-4">
            <HiOutlineUser
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="text"
              placeholder="Nom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Prénom */}
          <div className="relative mb-4">
            <HiOutlineUser
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="text"
              placeholder="Prénom"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Téléphone */}
          <div className="relative mb-4">
            <HiOutlinePhone
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="tel"
              placeholder="Numéro de téléphone"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Email */}
          <div className="relative mb-4">
            <HiOutlineMail
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Password */}
          <div className="relative mb-4">
            <HiOutlineLockClosed
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="password"
              placeholder="Mot de passe (min. 6 caractères)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative mb-5">
            <HiOutlineLockClosed
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-100 text-red-600 text-sm text-center py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-blue-500/30 transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Création du compte…
              </>
            ) : (
              "S'inscrire"
            )}
          </button>

          {/* Login link */}
          <p className="text-center text-gray-500 text-sm mt-6">
            Vous avez déjà un compte ?{" "}
            <Link
              href="/login"
              className="text-[#2563EB] font-semibold hover:underline"
            >
              Se connecter
            </Link>
          </p>

          <p className="text-center text-gray-400 text-xs mt-8">
            © 2026 WIC-STORE - Tous droits réservés
          </p>
        </form>
      </div>
    </div>
  );
}
