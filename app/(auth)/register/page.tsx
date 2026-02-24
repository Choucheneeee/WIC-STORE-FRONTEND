"use client";

import { useState } from "react";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
} from "react-icons/hi";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [prenom, setPrenom] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name ||!prenom ||!tel  || !email || !password || !confirmPassword) {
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
        body: JSON.stringify({ name, prenom, tel, email, password }),
      });
      if (!res.ok) {
        setError("Une erreur est survenue. Veuillez réessayer.");
        return;
      }
    } catch (err) {
      setError("Une erreur est survenue. Veuillez réessayer.");
      return;
    }

    setError("");
    console.log({ name ,prenom ,tel , email, password });
    alert("Register frontend OK");
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Left side - Image */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center"
        style={{ backgroundImage: "url('/login-bg.jpg')" }}
      ></div>

      {/* Right side - Form */}
      <div className="flex w-full md:w-1/2 justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md space-y-5"
        >
          <h2 className="text-2xl font-bold text-center text-[#334155]">
            Créer un compte
          </h2>

          {/* Name */}
          <div className="relative">
            <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="text"
              placeholder="Nom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {/* Prénom */}
          <div className="relative">
            <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="text"
              placeholder="Prénom"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {/* Téléphone */}
          <div className="relative">    
            <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="tel"
              placeholder="Numéro de téléphone"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>
        
          {/* Email */}
          <div className="relative">
            <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155]" />
            <input
              type="password"
              placeholder="Confirmer mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {error && (
            <p className="text-[#FF6B6B] text-sm text-center">{error}</p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#1A4D8C] text-white py-3 rounded-lg font-semibold
                       hover:bg-blue-800 hover:scale-105 transform transition"
          >
            S'inscrire
          </button>

          <p className="text-center text-sm text-[#334155]">
            Déjà un compte ?{" "}
            <span className="text-[#1A4D8C] cursor-pointer hover:underline">
              Se connecter
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}