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

    // ✅ Store token if needed (localStorage, cookies)
    localStorage.setItem('token', data.token);
    // Redirect
    router.push('/dashboard');

  } catch (err) {
    setError('Une erreur est survenue. Veuillez réessayer.');
  }
};


  return (
    <div className="flex min-h-screen">
      {/* Left side - Image */}
      <div className="hidden md:flex w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/img-login.jpg')" }}>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full md:w-1/2 justify-center items-center bg-gray-50">
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">Se connecter</h2>

          {/* Email input */}
          <div className="relative">
            <HiOutlineMail className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          {/* Password input */}
          <div className="relative">
            <HiOutlineLockClosed className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition"
          >
            Se connecter
          </button>

          <p className="text-center text-blue-600 cursor-pointer hover:underline">Mot de passe oublié ?</p>
        </form>
      </div>
    </div>
  );
}



const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4f46e5, #2563eb)", // gradient background
    fontFamily: "Inter, sans-serif",
  },
  form: {
    width: "360px",
    padding: "32px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
  },
  title: {
    textAlign: "center",
    marginBottom: "24px",
    color: "#1f2937",
  },
  inputGroup: {
    position: "relative",
    marginBottom: "16px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none",
    transition: "all 0.2s ease", // smooth focus animation
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    marginTop: "8px",
    transition: "background 0.3s ease, transform 0.2s ease", // hover effect
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginBottom: "12px",
    textAlign: "center",
    animation: "fadeIn 0.3s ease",
  },
  forgot: {
    textAlign: "center",
    marginTop: "12px",
    fontSize: "14px",
    color: "#2563eb",
    cursor: "pointer",
  },
};
