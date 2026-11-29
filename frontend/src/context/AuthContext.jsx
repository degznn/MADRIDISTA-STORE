import { createContext, useEffect, useMemo, useState } from "react";

import api from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
  };

  const loadProfile = async () => {
    if (!localStorage.getItem("access_token")) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get("auth/me/");
      setUser(data);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    window.addEventListener("auth:expired", logout);
    return () => window.removeEventListener("auth:expired", logout);
  }, []);

  const login = async (credentials) => {
    const { data } = await api.post("token/", credentials);
    localStorage.setItem("access_token", data.access);
    localStorage.setItem("refresh_token", data.refresh);
    const profile = await api.get("auth/me/");
    setUser(profile.data);
    return profile.data;
  };

  const register = async (payload) => {
    await api.post("auth/register/", payload);
    return login({ username: payload.username, password: payload.password });
  };

  const value = useMemo(
    () => ({ user, loading, login, logout, register, reloadProfile: loadProfile }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
