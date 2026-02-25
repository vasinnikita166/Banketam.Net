import React, { useMemo, useState } from "react";
import "./Login.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const navigate = useNavigate(), location = useLocation();
  const redirectTo = useMemo(() => location.state?.from || "/requests", [location.state]);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setFieldError("");
    setServerError("");

    const l = login.trim();
    if (!l || !password) {
      setFieldError("Введите логин и пароль");
      return;
    }

    setLoading(true);
    try {
      await onLogin(l, password);
      if (l === "Admin26") navigate("/admin", { replace: true });
      else navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(err?.message || "Ошибка входа");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="Login">
      <h1>Вход</h1>
      <form onSubmit={handleSubmit}>
        <label>Логин:</label>
        <input value={login} onChange={(e) => setLogin(e.target.value)} />
        <label>Пароль:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {fieldError && <div className="error">{fieldError}</div>}
        {serverError && <div className="error">{serverError}</div>}
        <button type="submit" disabled={loading}>{loading ? "Вход..." : "Войти"}</button>
      </form>
      <div className="hint">
        У вас нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link>
      </div>
    </div>
  );
}

export default Login;