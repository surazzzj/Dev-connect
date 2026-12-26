import { useState, useEffect, useCallback, createContext, useContext } from "react";
import authService from "../services/authService";
import { TOKEN_KEYS } from "../api/client";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getStoredUser());
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = authService.getAccessToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const me = await authService.getCurrentUser();
      setUser(me);
    } catch {
      authService.clearSession();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();

    const handleExpired = () => {
      setUser(null);
    };

    window.addEventListener("devconnect:auth-expired", handleExpired);
    return () =>
      window.removeEventListener("devconnect:auth-expired", handleExpired);
  }, [loadUser]);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    if (data.user) {
      setUser(data.user);
    } else {
      const me = await authService.getCurrentUser();
      setUser(me);
    }
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    if (data.user) {
      setUser(data.user);
    } else {
      const me = await authService.getCurrentUser();
      setUser(me);
    }
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const updateUserState = useCallback((updated) => {
    setUser((prev) => {
      const next = typeof updated === "function" ? updated(prev) : updated;
      if (next) {
        localStorage.setItem(TOKEN_KEYS.user, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        login,
        register,
        logout,
        refreshUser: loadUser,
        updateUserState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
