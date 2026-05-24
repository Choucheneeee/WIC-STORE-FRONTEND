"use client";

import { useState } from "react";
import { Save, Globe, Bell, Shield, User, Lock, KeyRound, Eye, EyeOff } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "WIC-STORE",
    adminEmail: "adminwic@wicstore.com",
    notificationsEnabled: true,
    twoFactorAuth: false,
    defaultLanguage: "en",
    maintenanceMode: false,
    allowNewRegistrations: true,
  });

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const handleSave = () => {
    alert("Settings saved (demo)");
  };

  const handlePasswordChange = async () => {
    setPasswordError("");
    setPasswordSuccess("");

    // Validation
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordError("All password fields are required.");
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    // Demo: replace with real API call
    // const token = localStorage.getItem("token");
    // const res = await fetch("/api/admin/change-password", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    //   body: JSON.stringify({
    //     currentPassword: passwordData.currentPassword,
    //     newPassword: passwordData.newPassword,
    //   }),
    // });
    // if (!res.ok) throw new Error("Failed to change password");
    
    // Simulate API call
    setTimeout(() => {
      if (passwordData.currentPassword === "admin123") { // dummy check
        setPasswordSuccess("Password changed successfully!");
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        setPasswordError("Current password is incorrect.");
      }
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-center justify-between mt-0 pt-0">
        <h1 className="text-2xl font-bold text-[#1A4D8C]">Settings</h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A4D8C] text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition shadow-sm"
        >
          <Save className="h-4 w-4" /> Save Changes
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 shadow-sm">
        {/* General */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-[#1A4D8C]" />
            <h2 className="font-semibold text-[#1A4D8C]">General</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Site Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full rounded-lg border-gray-200 text-sm focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Admin Email</label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                className="w-full rounded-lg border-gray-200 text-sm focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
              />
            </div>
          </div>
        </div>

        
        {/* Security */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-[#1A4D8C]" />
            <h2 className="font-semibold text-[#1A4D8C]">Security</h2>
          </div>
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#334155]">Two‑factor authentication (admin)</span>
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })}
              className="rounded border-gray-300 text-[#1A4D8C] focus:ring-[#1A4D8C]"
            />
          </label>
        </div>

        {/* Change Password */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="h-5 w-5 text-[#1A4D8C]" />
            <h2 className="font-semibold text-[#1A4D8C]">Change Password</h2>
          </div>
          <div className="space-y-4">
            {/* Current Password */}
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Current Password</label>
              <div className="relative">
                <input
                  type={showPassword.current ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full rounded-lg border-gray-200 text-sm pr-10 focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword({ ...showPassword, current: !showPassword.current })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">New Password</label>
              <div className="relative">
                <input
                  type={showPassword.new ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full rounded-lg border-gray-200 text-sm pr-10 focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword({ ...showPassword, new: !showPassword.new })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full rounded-lg border-gray-200 text-sm pr-10 focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword({ ...showPassword, confirm: !showPassword.confirm })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {passwordError && (
              <div className="text-xs text-red-600 bg-red-50 p-2 rounded-lg">
                {passwordError}
              </div>
            )}
            {passwordSuccess && (
              <div className="text-xs text-green-600 bg-green-50 p-2 rounded-lg">
                {passwordSuccess}
              </div>
            )}

            <button
              onClick={handlePasswordChange}
              className="flex items-center gap-2 px-4 py-2 bg-[#FF6B6B] text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition shadow-sm"
            >
              <KeyRound className="h-4 w-4" /> Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}