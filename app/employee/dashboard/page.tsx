"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

interface StoreInfo {
  id: number;
  name: string;
  address?: string;
  phone?: string;
  ville?: string;
}

interface EmployeeProfile {
  user: {
    id: number;
    email: string;
    user_type: string;
  };
  employee: {
    id: number;
    prenom: string;
    nom: string;
    name: string;
    role: "admin" | "editor" | "viewer";
    is_active: boolean;
    storeId: number;
    storeName: string;
    store: StoreInfo;
  };
}

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3100";

export default function EmployeeDashboardPage() {
  const { user, employee, token, logout } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState<EmployeeProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch detailed profile from API
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/api/stores/employee/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to load profile");
        }

        const data = await res.json();
        setProfile(data);
      } catch (err: any) {
        setError(err.message || "Error loading profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  // Guard: redirect if not an employee
  useEffect(() => {
    if (!loading && (!user || user.user_type !== "store_employee")) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!employee || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600">Please sign in to access your dashboard.</p>
        </div>
      </div>
    );
  }

  const currentEmployee = profile?.employee || employee;
  const store = profile?.employee?.store;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">WIC Store Employee</h1>
            <p className="text-sm text-gray-500">{currentEmployee.storeName}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{currentEmployee.name}</p>
              <p className="text-xs text-gray-500 capitalize">{currentEmployee.role}</p>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome, {currentEmployee.prenom || currentEmployee.name}!
          </h2>
          <p className="text-gray-600">
            You are signed in as{" "}
            <span className="font-medium capitalize">{currentEmployee.role}</span> for{" "}
            <span className="font-medium">{currentEmployee.storeName}</span>.
          </p>
        </div>

        {/* Store Info Card */}
        {store && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Store Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Store Name</p>
                <p className="font-medium">{store.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Store ID</p>
                <p className="font-medium">{store.id}</p>
              </div>
              {store.address && (
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium">{store.address}</p>
                </div>
              )}
              {store.phone && (
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">{store.phone}</p>
                </div>
              )}
              {store.ville && (
                <div>
                  <p className="text-sm text-gray-500">City</p>
                  <p className="font-medium">{store.ville}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Role-based Content Sections */}

        {/* ADMIN: Full management access */}
        {currentEmployee.role === "admin" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Administrator Space
              </h3>
              <p className="text-gray-600 mb-4">
                You have full management access to this store.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="Manage Products"
                  description="Add, edit, and delete products"
                  href={`/employee/products`}
                />
                <DashboardCard
                  title="Manage Promotions"
                  description="Create and manage promotions"
                  href={`/employee/promotions`}
                />
                <DashboardCard
                  title="Store Settings"
                  description="Configure store details"
                  href={`/employee/settings`}
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Team Management
              </h3>
              <p className="text-gray-600 mb-4">
                Manage employees and their access levels.
              </p>
              <DashboardCard
                title="Team Members"
                description="View and manage store employees"
                href={`/employee/members`}
              />
            </div>
          </div>
        )}

        {/* EDITOR: Product and stock management */}
        {currentEmployee.role === "editor" && (
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Editor Space
            </h3>
            <p className="text-gray-600 mb-4">
              You can manage products and inventory for this store.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DashboardCard
                title="Products"
                description="Manage products and stock"
                href={`/employee/products`}
              />
              <DashboardCard
                title="Promotions"
                description="View and manage promotions"
                href={`/employee/promotions`}
              />
            </div>
          </div>
        )}

        {/* VIEWER: Read-only access */}
        {currentEmployee.role === "viewer" && (
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Viewer Space
            </h3>
            <p className="text-gray-600 mb-4">
              You have read-only access to store data.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DashboardCard
                title="View Products"
                description="Browse products and inventory"
                href={`/employee/products`}
              />
              <DashboardCard
                title="View Promotions"
                description="See active promotions"
                href={`/employee/promotions`}
              />
            </div>
          </div>
        )}

        {/* Account Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-medium capitalize">{currentEmployee.role}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Active
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Dashboard Card Component
function DashboardCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
    >
      <h4 className="font-medium text-gray-900">{title}</h4>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </a>
  );
}