"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
  HiOutlinePhone,
} from "react-icons/hi";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [prenom, setPrenom] = useState("");
  const [phone, setPhone] = useState("");   // renamed from tel → phone (internal state only)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!name || !prenom || !phone || !email || !password || !confirmPassword) {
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

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // The proxy at /api/auth/register reads "tel" and maps it to "phone"
        // for the backend. We keep the key "tel" here so the proxy mapping
        // continues to work without any proxy changes.
        body: JSON.stringify({ name, prenom, tel: phone, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || data.message || "Une erreur est survenue. Veuillez réessayer.");
        return;
      }

      // Registration successful — redirect to login with success indicator
      router.push("/login?registered=true");
    } catch (err) {
      setError("Une erreur est survenue. Veuillez réessayer.");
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
          <h2 className="text-2xl font-bold text-center text-[#334155]">
            Créer un compte
          </h2>

          {/* Nom */}
          <div className="relative">
            <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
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
          <div className="relative">
            <HiOutlinePhone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="tel"
              placeholder="Numéro de téléphone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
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

          {/* Mot de passe */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="password"
              placeholder="Mot de passe (min. 6 caractères)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700 disabled:opacity-60"
            />
          </div>

          {/* Confirmer mot de passe */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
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
            className="w-full bg-[#1A4D8C] text-white py-3 rounded-lg font-semibold
                       hover:bg-blue-800 hover:scale-105 transform transition
                       disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>

          <p className="text-center text-sm text-[#334155]">
            Déjà un compte ?{" "}
            <a href="/login" className="text-[#1A4D8C] cursor-pointer hover:underline">
              Se connecter
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
