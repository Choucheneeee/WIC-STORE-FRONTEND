"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
  HiOutlinePhone,
} from "react-icons/hi";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [prenom, setPrenom] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !name ||
      !prenom ||
      !tel ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          prenom,
          tel,
          email,
          password,
        }),
      });

      if (!res.ok) {
        setError("Une erreur est survenue. Veuillez réessayer.");
        return;
      }

      setSuccess("Compte créé avec succès !");
      
      setName("");
      setPrenom("");
      setTel("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB]">
      
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10 relative overflow-hidden">
        
        {/* Blur effects */}
        <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-red-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

        <div className="relative z-10 text-center">
          
          {/* Logo */}
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
            <Image
              src="/logo-wicstore.png"
              alt="WIC-STORE"
              width={500}
              height={250}
              className="mx-auto object-contain"
              priority
            />
          </div>

          <h1 className="mt-8 text-5xl font-extrabold text-white tracking-wide">
            Rejoignez WIC-STORE
          </h1>

          <p className="mt-4 text-lg text-blue-100 max-w-md mx-auto leading-relaxed">
            Créez votre compte et commencez à gérer votre plateforme
            e-commerce facilement et efficacement.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-6">
        
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20"
        >
          
          {/* Mobile Logo */}
          <div className="flex justify-center mb-6 lg:hidden">
            <Image
              src="/logo-wicstore.jpg"
              alt="WIC-STORE"
              width={220}
              height={100}
              className="object-contain"
            />
          </div>

          <h2 className="text-3xl font-bold text-center text-[#0F172A]">
            Créer un compte
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Inscrivez-vous à la plateforme WIC-STORE
          </p>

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
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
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
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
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
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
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
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100 outline-none transition text-gray-700"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-100 text-red-600 text-sm text-center py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="bg-green-100 text-green-600 text-sm text-center py-3 rounded-xl mb-4">
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] hover:shadow-blue-500/30 transition duration-300"
          >
            S'inscrire
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-500 text-sm mt-6">
            Vous avez déjà un compte ?{" "}
            <Link
              href="/login"
              className="text-[#2563EB] font-semibold hover:underline"
            >
              Se connecter
            </Link>
          </p>

          {/* Footer */}
          <p className="text-center text-gray-400 text-xs mt-8">
            © 2026 WIC-STORE - Tous droits réservés
          </p>
        </form>
      </div>
    </div>
  );
}