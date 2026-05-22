"use client";

import { useState } from "react";
import { Save, Globe, Bell, Shield, User } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "WIC-STORE",
    adminEmail: "superadmin@wicstore.com",
    notificationsEnabled: true,
    twoFactorAuth: false,
    defaultLanguage: "en",
    maintenanceMode: false,
    allowNewRegistrations: true,
  });

  const handleSave = () => {
    alert("Settings saved (demo)");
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

        {/* Notifications */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-[#1A4D8C]" />
            <h2 className="font-semibold text-[#1A4D8C]">Notifications</h2>
          </div>
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#334155]">Enable system notifications</span>
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={(e) => setSettings({ ...settings, notificationsEnabled: e.target.checked })}
              className="rounded border-gray-300 text-[#1A4D8C] focus:ring-[#1A4D8C]"
            />
          </label>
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

        {/* Preferences */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-[#1A4D8C]" />
            <h2 className="font-semibold text-[#1A4D8C]">Preferences</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Default Language</label>
              <select
                value={settings.defaultLanguage}
                onChange={(e) => setSettings({ ...settings, defaultLanguage: e.target.value })}
                className="rounded-lg border-gray-200 text-sm focus:border-[#1A4D8C] focus:ring-[#1A4D8C]/20"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ar">العربية</option>
              </select>
            </div>
            <label className="flex items-center justify-between">
              <span className="text-sm text-[#334155]">Maintenance mode</span>
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                className="rounded border-gray-300 text-[#1A4D8C] focus:ring-[#1A4D8C]"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-[#334155]">Allow new store registrations</span>
              <input
                type="checkbox"
                checked={settings.allowNewRegistrations}
                onChange={(e) => setSettings({ ...settings, allowNewRegistrations: e.target.checked })}
                className="rounded border-gray-300 text-[#1A4D8C] focus:ring-[#1A4D8C]"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}