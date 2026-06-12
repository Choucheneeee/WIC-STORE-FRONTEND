"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

// User types
export type UserType = "adminwic" | "adminstore" | "store_employee";

export type User = {
  id: number;
  email: string;
  user_type: UserType;
  nom?: string;
  prenom?: string;
  phone?: string;
};

export type EmployeeData = {
  id: number;
  prenom: string;
  nom: string;
  name: string;
  role: "admin" | "editor" | "viewer";
  storeId: number;
  storeName?: string;
};

type AuthContextType = {
  user: User | null;
  employee: EmployeeData | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  employeeLogin: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3100";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [employee, setEmployee] = useState<EmployeeData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Helper: redirect based on user type
  const redirectByRole = useCallback(
    (userType: UserType) => {
      switch (userType) {
        case "adminwic":
          router.push("/adminwic/dashboard/mes-stores");
          break;
        case "adminstore":
          router.push("/adminstore/dashboard/mes-stores");
          break;
        case "store_employee":
          router.push("/employee/dashboard");
          break;
        default:
          router.push("/");
      }
    },
    [router]
  );

  // On mount: restore session from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedEmployee = localStorage.getItem("employee");
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } catch {
          localStorage.removeItem("user");
        }
      }
      if (storedEmployee) {
        try {
          const parsedEmployee = JSON.parse(storedEmployee);
          setEmployee(parsedEmployee);
        } catch {
          localStorage.removeItem("employee");
        }
      }
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  // Generic login (for adminstore, adminwic)
  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.error || data.message || "Login failed");

    const userFromResponse: User = {
      id: data.user.id,
      email: data.user.email,
      user_type: data.user.user_type,
      ...(data.adminstore || {}),
      ...(data.adminwic || {}),
    };

    setUser(userFromResponse);
    setToken(data.token);
    setEmployee(null);

    localStorage.setItem("user", JSON.stringify(userFromResponse));
    localStorage.setItem("token", data.token);
    localStorage.removeItem("employee");

    redirectByRole(userFromResponse.user_type);
  };

  // Employee-specific login
  const employeeLogin = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/api/stores/employee/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Employee login failed");

    const userFromResponse: User = {
      id: data.user.id,
      email: data.user.email,
      user_type: "store_employee",
    };

    const employeeData: EmployeeData = {
      id: data.employee.id,
      prenom: data.employee.prenom,
      nom: data.employee.nom,
      name: data.employee.name,
      role: data.employee.role,
      storeId: data.employee.storeId,
      storeName: data.employee.storeName,
    };

    setUser(userFromResponse);
    setEmployee(employeeData);
    setToken(data.token);

    localStorage.setItem("user", JSON.stringify(userFromResponse));
    localStorage.setItem("employee", JSON.stringify(employeeData));
    localStorage.setItem("token", data.token);

    router.push("/employee/dashboard");
  };

  // Register (for public registration - adminstore mainly)
  const register = async (userData: any) => {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.error || data.message || "Registration failed");

    // Guard: token must be present — never store "undefined" in localStorage
    if (!data.token || typeof data.token !== "string") {
      throw new Error("Registration succeeded but no token was returned. Please log in.");
    }

    const userFromResponse: User = {
      id: data.user.id,
      email: data.user.email,
      user_type: data.user.user_type,
      ...(data.adminstore || {}),
      ...(data.adminwic || {}),
    };

    setUser(userFromResponse);
    setToken(data.token);
    setEmployee(null);

    localStorage.setItem("user", JSON.stringify(userFromResponse));
    localStorage.setItem("token", data.token);
    localStorage.removeItem("employee");

    redirectByRole(userFromResponse.user_type);
  };

  // Logout - clears everything and redirects to home
  const logout = useCallback(() => {
    setUser(null);
    setEmployee(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("employee");
    localStorage.removeItem("token");

    // Attempt server-side logout (best effort)
    fetch(`${API_URL}/api/auth/logout`, { method: "POST" }).catch(() => {});

    router.push("/");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        employee,
        token,
        loading,
        login,
        employeeLogin,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}