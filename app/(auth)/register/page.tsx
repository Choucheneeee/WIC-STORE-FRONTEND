"use client";

import { useState } from "react";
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

          {/* Nom */}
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

          {/* Mot de passe */}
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

          {/* Confirmer mot de passe */}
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
