"use client";

import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
} from "react-icons/hi";

export default function LoginPage() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Merci de remplir tous les champs");
      return;
    }

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB]">
      
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10 relative overflow-hidden">
        
        {/* Background blur circles */}
        <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-red-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

        <div className="relative z-10 flex flex-col items-center text-center">

  {/* Logo */}
  <img
    src="/logo-wicstore.jpg"
    alt="WIC-STORE"
    className="w-[420px] object-contain mb-6"
  />

  <h1 className="text-5xl font-extrabold text-white tracking-wide">
    WIC-STORE
  </h1>

  <p className="mt-4 text-lg text-blue-100 max-w-md leading-relaxed">
    Plateforme E-Commerce Universelle moderne pour gérer
    vos magasins, commandes et utilisateurs facilement.
  </p>
</div>
</div>
      {/* Right Side */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-6">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/20"
        >
          
         

          {/* Email */}
          <div className="relative mb-5">
            <HiOutlineMail
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              size={22}
            />

            <input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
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
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-100 text-red-600 text-sm text-center py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          {/* Forgot password */}
          <div className="text-right mb-6">
            <button
              type="button"
              className="text-sm text-[#2563EB] hover:underline"
            >
              Mot de passe oublié ?
            </button>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-blue-500/30 transition duration-300"
          >
            Se connecter
          </button>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-8">
            © 2026 WIC-STORE - Tous droits réservés
          </p>
        </form>
      </div>
    </div>
  );
}