// src/context/AuthContext.tsx
// Works for both demo (mockApi) and production (real JWT).
// Persists token + user to localStorage so refresh doesn't log out.

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";            // ✅ Fix 1: type-only import

interface AuthUser {
  email:          string;
  name:           string;
  role:           string;
  organizationId: number;
  token:          string;
}

interface AuthContextType {
  user:    AuthUser | null;
  token:   string | null;
  loading: boolean;
  isReady: boolean;
  login:   (data: AuthUser) => void;
  logout:  () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,    setUser]    = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ms_user");
      if (stored) setUser(JSON.parse(stored));
    } catch { /* corrupt storage — ignore */ }
    finally { setIsReady(true); }
  }, []);

  const login = (data: AuthUser) => {
    setUser(data);
    localStorage.setItem("ms_user", JSON.stringify(data));
    localStorage.setItem("ms_token", data.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ms_user");
    localStorage.removeItem("ms_token");
  };

  return (
    <AuthContext.Provider value={{ user, token: user?.token ?? null, loading: !isReady, isReady, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Convenience hook
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
