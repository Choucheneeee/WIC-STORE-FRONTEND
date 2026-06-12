'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLockClosed,
  HiOutlinePencil,
  HiOutlineCheck,
  HiOutlineX,
  HiOutlineShieldCheck,
  HiOutlineCalendar,
} from 'react-icons/hi';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProfileData {
  id: number;
  email: string;
  user_type: string;
  created_at: string;
  nom: string;
  prenom: string;
  phone: string;
  adminstore_id: number | null;
}

interface Alert {
  type: 'success' | 'error';
  text: string;
}

// ─── Validation helpers ───────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s\-().]{6,19}$/;

function validateProfile(data: {
  nom: string;
  prenom: string;
  email: string;
  phone: string;
}): string | null {
  if (!data.prenom.trim()) return 'Le prénom est obligatoire.';
  if (!data.nom.trim()) return 'Le nom est obligatoire.';
  if (!data.email.trim()) return "L'email est obligatoire.";
  if (!EMAIL_RE.test(data.email)) return "Format d'email invalide.";
  if (data.phone && !PHONE_RE.test(data.phone))
    return 'Format de téléphone invalide.';
  return null;
}

function validatePassword(data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): string | null {
  if (!data.currentPassword) return 'Le mot de passe actuel est obligatoire.';
  if (!data.newPassword) return 'Le nouveau mot de passe est obligatoire.';
  if (data.newPassword.length < 8)
    return 'Le nouveau mot de passe doit contenir au moins 8 caractères.';
  if (!/[A-Z]/.test(data.newPassword))
    return 'Le nouveau mot de passe doit contenir au moins une majuscule.';
  if (!/[0-9]/.test(data.newPassword))
    return 'Le nouveau mot de passe doit contenir au moins un chiffre.';
  if (data.newPassword !== data.confirmPassword)
    return 'Les mots de passe ne correspondent pas.';
  return null;
}

// ─── Skeleton loader ──────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10 animate-pulse">
      <div className="w-10 h-10 rounded-full bg-white/10 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="h-4 w-48 rounded bg-white/15" />
      </div>
    </div>
  );
}

// ─── Alert banner ─────────────────────────────────────────────────────────────

function AlertBanner({ alert, onDismiss }: { alert: Alert; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 5000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const isSuccess = alert.type === 'success';
  return (
    <div
      className={`flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border shadow-lg mb-6 ${
        isSuccess
          ? 'bg-green-500/20 border-green-400/30 text-green-100'
          : 'bg-red-500/20 border-red-400/30 text-red-100'
      }`}
    >
      <span className="flex items-center gap-2">
        {isSuccess ? (
          <HiOutlineCheck className="text-xl flex-shrink-0" />
        ) : (
          <HiOutlineX className="text-xl flex-shrink-0" />
        )}
        {alert.text}
      </span>
      <button onClick={onDismiss} className="text-current opacity-60 hover:opacity-100 transition">
        <HiOutlineX className="text-lg" />
      </button>
    </div>
  );
}

// ─── Password strength bar ────────────────────────────────────────────────────

function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const colors = ['bg-red-500', 'bg-orange-400', 'bg-yellow-400', 'bg-green-500'];
  const labels = ['Très faible', 'Faible', 'Bon', 'Fort'];

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i < score ? colors[score - 1] : 'bg-white/20'
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-blue-200">{score > 0 ? labels[score - 1] : ''}</p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { token, loading: authLoading, user: authUser } = useAuth();
  const router = useRouter();

  // Profile state
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profileAlert, setProfileAlert] = useState<Alert | null>(null);

  // Form state — mirrors profile fields
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    phone: '',
  });

  // Password state
  const [pwd, setPwd] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [changingPwd, setChangingPwd] = useState(false);
  const [pwdAlert, setPwdAlert] = useState<Alert | null>(null);
  const [showPwd, setShowPwd] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // ── Redirect if not authenticated ──────────────────────────────────────────
  useEffect(() => {
    if (!authLoading && !token) {
      router.replace('/login');
    }
  }, [authLoading, token, router]);

  // ── Fetch profile from API ─────────────────────────────────────────────────
  const fetchProfile = useCallback(async () => {
    if (!token) return;
    setProfileLoading(true);
    try {
      const res = await fetch('/api/profile/me', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: ProfileData = await res.json();
      setProfile(data);
      setForm({
        prenom: data.prenom,
        nom: data.nom,
        email: data.email,
        phone: data.phone,
      });
    } catch (err: any) {
      setProfileAlert({ type: 'error', text: 'Impossible de charger le profil.' });
    } finally {
      setProfileLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchProfile();
  }, [token, fetchProfile]);

  // ── Handle profile save ────────────────────────────────────────────────────
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateProfile(form);
    if (validationError) {
      setProfileAlert({ type: 'error', text: validationError });
      return;
    }

    setSaving(true);
    setProfileAlert(null);
    try {
      const res = await fetch('/api/profile/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nom: form.nom.trim(),
          prenom: form.prenom.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur lors de la mise à jour.');

      // Update local state immediately — no need to refetch
      setProfile((prev) => (prev ? { ...prev, ...data } : prev));
      setForm({
        prenom: data.prenom,
        nom: data.nom,
        email: data.email,
        phone: data.phone,
      });
      setIsEditing(false);
      setProfileAlert({ type: 'success', text: 'Profil mis à jour avec succès !' });
    } catch (err: any) {
      setProfileAlert({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  // ── Handle password change ────────────────────────────────────────────────
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validatePassword(pwd);
    if (validationError) {
      setPwdAlert({ type: 'error', text: validationError });
      return;
    }

    setChangingPwd(true);
    setPwdAlert(null);
    try {
      const res = await fetch('/api/profile/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(pwd),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur lors du changement de mot de passe.');
      setPwdAlert({ type: 'success', text: 'Mot de passe modifié avec succès !' });
      setPwd({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      setPwdAlert({ type: 'error', text: err.message });
    } finally {
      setChangingPwd(false);
    }
  };

  // ── Cancel edit — reset form to last saved profile ────────────────────────
  const cancelEdit = () => {
    if (profile) {
      setForm({
        prenom: profile.prenom,
        nom: profile.nom,
        email: profile.email,
        phone: profile.phone,
      });
    }
    setIsEditing(false);
    setProfileAlert(null);
  };

  // ── Loading — waiting for auth ────────────────────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#2563EB] p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Mon Profil
        </h1>
        <p className="text-blue-200 mt-2 text-sm sm:text-base">
          Gérez vos informations personnelles et la sécurité de votre compte.
        </p>
      </div>

      {/* Global profile alert */}
      {profileAlert && (
        <AlertBanner alert={profileAlert} onDismiss={() => setProfileAlert(null)} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── LEFT: Personal information ── */}
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">
            {/* Card header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/30 flex items-center justify-center">
                  <HiOutlineUser className="text-blue-200 text-xl" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Informations personnelles
                </h2>
              </div>

              {!profileLoading && (
                <>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-blue-100 hover:text-white text-sm font-medium transition"
                    >
                      <HiOutlinePencil className="text-base" />
                      Modifier
                    </button>
                  ) : (
                    <button
                      onClick={cancelEdit}
                      disabled={saving}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-200 text-sm font-medium transition disabled:opacity-50"
                    >
                      <HiOutlineX className="text-base" />
                      Annuler
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Read mode */}
            {!isEditing && (
              <div className="space-y-4">
                {profileLoading ? (
                  <>
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                  </>
                ) : (
                  <>
                    <InfoRow
                      icon={<HiOutlineUser className="text-blue-300 text-2xl" />}
                      label="Prénom"
                      value={profile?.prenom || '—'}
                    />
                    <InfoRow
                      icon={<HiOutlineUser className="text-blue-300 text-2xl" />}
                      label="Nom"
                      value={profile?.nom || '—'}
                    />
                    <InfoRow
                      icon={<HiOutlineMail className="text-blue-300 text-2xl" />}
                      label="Email"
                      value={profile?.email || '—'}
                    />
                    <InfoRow
                      icon={<HiOutlinePhone className="text-blue-300 text-2xl" />}
                      label="Téléphone"
                      value={profile?.phone || '—'}
                    />
                    {profile?.created_at && (
                      <InfoRow
                        icon={<HiOutlineCalendar className="text-blue-300 text-2xl" />}
                        label="Membre depuis"
                        value={new Date(profile.created_at).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      />
                    )}
                  </>
                )}
              </div>
            )}

            {/* Edit mode */}
            {isEditing && (
              <form onSubmit={handleSaveProfile} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Prénom *"
                    id="prenom"
                    type="text"
                    value={form.prenom}
                    onChange={(v) => setForm((f) => ({ ...f, prenom: v }))}
                    placeholder="Votre prénom"
                    disabled={saving}
                    autoComplete="given-name"
                  />
                  <Field
                    label="Nom *"
                    id="nom"
                    type="text"
                    value={form.nom}
                    onChange={(v) => setForm((f) => ({ ...f, nom: v }))}
                    placeholder="Votre nom"
                    disabled={saving}
                    autoComplete="family-name"
                  />
                </div>
                <Field
                  label="Email *"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  placeholder="votre@email.com"
                  disabled={saving}
                  autoComplete="email"
                />
                <Field
                  label="Téléphone"
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                  placeholder="+216 XX XXX XXX"
                  disabled={saving}
                  autoComplete="tel"
                />

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {saving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Enregistrement…
                    </>
                  ) : (
                    <>
                      <HiOutlineCheck className="text-lg" />
                      Enregistrer
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── RIGHT: Change password ── */}
        <div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/30 flex items-center justify-center">
                <HiOutlineShieldCheck className="text-orange-200 text-xl" />
              </div>
              <h2 className="text-xl font-bold text-white">Mot de passe</h2>
            </div>

            {pwdAlert && (
              <AlertBanner alert={pwdAlert} onDismiss={() => setPwdAlert(null)} />
            )}

            <form onSubmit={handleChangePassword} noValidate className="space-y-4">
              <PasswordField
                label="Mot de passe actuel *"
                id="currentPassword"
                value={pwd.currentPassword}
                onChange={(v) => setPwd((p) => ({ ...p, currentPassword: v }))}
                show={showPwd.current}
                onToggleShow={() => setShowPwd((s) => ({ ...s, current: !s.current }))}
                disabled={changingPwd}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <div>
                <PasswordField
                  label="Nouveau mot de passe *"
                  id="newPassword"
                  value={pwd.newPassword}
                  onChange={(v) => setPwd((p) => ({ ...p, newPassword: v }))}
                  show={showPwd.new}
                  onToggleShow={() => setShowPwd((s) => ({ ...s, new: !s.new }))}
                  disabled={changingPwd}
                  placeholder="Min. 8 caractères"
                  autoComplete="new-password"
                />
                <PasswordStrength password={pwd.newPassword} />
              </div>
              <PasswordField
                label="Confirmer le mot de passe *"
                id="confirmPassword"
                value={pwd.confirmPassword}
                onChange={(v) => setPwd((p) => ({ ...p, confirmPassword: v }))}
                show={showPwd.confirm}
                onToggleShow={() => setShowPwd((s) => ({ ...s, confirm: !s.confirm }))}
                disabled={changingPwd}
                placeholder="Répéter le nouveau mot de passe"
                autoComplete="new-password"
              />

              {/* Match indicator */}
              {pwd.confirmPassword && (
                <p
                  className={`text-xs ${
                    pwd.newPassword === pwd.confirmPassword
                      ? 'text-green-400'
                      : 'text-red-400'
                  }`}
                >
                  {pwd.newPassword === pwd.confirmPassword
                    ? '✓ Les mots de passe correspondent'
                    : '✗ Les mots de passe ne correspondent pas'}
                </p>
              )}

              <button
                type="submit"
                disabled={changingPwd}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
              >
                {changingPwd ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Mise à jour…
                  </>
                ) : (
                  <>
                    <HiOutlineShieldCheck className="text-lg" />
                    Mettre à jour
                  </>
                )}
              </button>
            </form>

            {/* Password rules */}
            <div className="mt-5 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs text-blue-300 font-medium mb-2">Règles du mot de passe :</p>
              <ul className="space-y-1">
                {[
                  { rule: pwd.newPassword.length >= 8, text: '8 caractères minimum' },
                  { rule: /[A-Z]/.test(pwd.newPassword), text: 'Une majuscule' },
                  { rule: /[0-9]/.test(pwd.newPassword), text: 'Un chiffre' },
                  { rule: /[^A-Za-z0-9]/.test(pwd.newPassword), text: 'Un caractère spécial (recommandé)' },
                ].map(({ rule, text }) => (
                  <li key={text} className="flex items-center gap-2 text-xs">
                    <span className={rule ? 'text-green-400' : 'text-white/30'}>
                      {rule ? '✓' : '○'}
                    </span>
                    <span className={rule ? 'text-green-300' : 'text-blue-300/60'}>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10">
      <div className="flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-blue-300 font-medium uppercase tracking-wide mb-0.5">
          {label}
        </p>
        <p className="text-white font-semibold truncate">{value}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  type,
  value,
  onChange,
  placeholder,
  disabled,
  autoComplete,
}: {
  label: string;
  id: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-blue-200 font-medium mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
}

function PasswordField({
  label,
  id,
  value,
  onChange,
  show,
  onToggleShow,
  placeholder,
  disabled,
  autoComplete,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggleShow: () => void;
  placeholder?: string;
  disabled?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-blue-200 font-medium mb-1.5">
        {label}
      </label>
      <div className="relative">
        <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300 text-lg pointer-events-none" />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className="w-full bg-white/10 border border-white/20 rounded-xl pl-11 pr-11 py-3 text-white placeholder:text-white/30 focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          type="button"
          onClick={onToggleShow}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition text-sm"
          tabIndex={-1}
        >
          {show ? 'Masquer' : 'Voir'}
        </button>
      </div>
    </div>
  );
}
