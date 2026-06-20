'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Store, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getDashboardRoute } from '@/lib/auth';

export default function EmployeeLoginPage() {
  const router = useRouter();
  const { user, setUser, setToken } = useAuth() as any; // Temporarily cast to any to access setters
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please fill in both fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || 'Invalid credentials');
        return;
      }

      // Enforce employee-only access on this login page
      if (data.user?.user_type !== 'store_employee') {
        setError('This login is for store employees only.');
        return;
      }

      // Persist session and update AuthContext state
      const userObj = {
        ...data.user,
        ...(data.employee || {}),
      };
      
      if (setUser && setToken) {
        setUser(userObj);
        setToken(data.token);
      }
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userObj));

      router.replace(getDashboardRoute(userObj.user_type));
    } catch {
      setError('Could not reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EBF2FC] mb-1">
            <Store className="h-6 w-6 text-[#1A4D8C]" />
          </div>
          <h1 className="text-2xl font-bold text-[#1A4D8C]">Employee Login</h1>
          <p className="text-sm text-gray-400">Access your store portal</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#334155] mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                placeholder="you@store.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#334155] mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="pl-9 w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#1A4D8C] focus:border-[#1A4D8C] outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1A4D8C] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#143D70] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
