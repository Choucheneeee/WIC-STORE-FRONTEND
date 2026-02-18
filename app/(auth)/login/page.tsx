"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Merci de remplir tous les champs');
      return;
    }

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Email ou mot de passe incorrect');
        return;
      }

      localStorage.setItem('token', data.token);
      router.push('/adminstore/dashboard/mes-stores');
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Left side - Image */}
      <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/img-login.jpg')" }}>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full md:w-1/2 justify-center items-center">
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-center text-[#334155]">Se connecter</h2>

          {/* Email input */}
          <div className="relative">
            <HiOutlineMail className="absolute top-1/2 left-3 -translate-y-1/2 text-[#334155]" size={20} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {/* Password input */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute top-1/2 left-3 -translate-y-1/2 text-[#334155]" size={20} />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#1A4D8C] outline-none transition text-[#334155] placeholder:text-gray-400"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-[#1A4D8C] text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transform hover:scale-105 transition"
          >
            Se connecter
          </button>

          <p className="text-center text-[#1A4D8C] cursor-pointer hover:underline">
            Mot de passe oublié ?
          </p>
        </form>
      </div>
    </div>
  );
}