import { useEffect, useMemo, useState } from "react";
import { CONFIG } from "../config";

const API_URL = CONFIG.API_URL;

function readJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useAuth() {
  const [user, setUser] = useState(() => readJSON("user", null));
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isAuth = useMemo(() => Boolean(token), [token]);
  const isAdmin = useMemo(
    () => user?.role === "admin" || user?.login === "adminka",
    [user]
  );

  useEffect(() => {
    const storedToken = localStorage.getItem("token") || "";
    const storedUser = readJSON("user", null);

    if (storedToken !== token) setToken(storedToken);
    if (JSON.stringify(storedUser) !== JSON.stringify(user)) setUser(storedUser);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(login, password) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || "Неправильный логин или пароль");
      }

      if (!data?.token) throw new Error("Сервер не вернул token");
      if (!data?.user) throw new Error("Сервер не вернул user");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      return data;
    } catch (e) {
      setError(e?.message || "Ошибка входа");
      throw e;
    } finally {
      setLoading(false);
    }
  }

  async function register({ login, password, fio, phone, email }) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/registration`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password, fio, phone, email }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || "Ошибка регистрации");
      }

      return data;
    } catch (e) {
      setError(e?.message || "Ошибка регистрации");
      throw e;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
    setUser(null);
    setError("");
  }

  return {
    user,
    token,
    isAuth,
    isAdmin,
    loading,
    error,
    login,
    register,
    logout,
  };
}