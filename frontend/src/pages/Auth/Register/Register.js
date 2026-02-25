import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register({ onRegister }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fio: "",
    phone: "",
    email: "",
    login: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const patterns = {
    fio: /^[А-Яа-яЁё\s]+$/,
    phone: /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  };

  function setField(name, value) {
    setForm((p) => ({ ...p, [name]: value }));
  }

  function validate() {
    const e = {};

    if (!form.fio.trim()) e.fio = "Введите ФИО";
    else if (!patterns.fio.test(form.fio.trim())) e.fio = "ФИО: кириллица и пробелы";
    if (!form.phone.trim()) e.phone = "Введите телефон";
    else if (!patterns.phone.test(form.phone.trim())) e.phone = "Формат +7(XXX)-XXX-XX-XX";
    if (!form.email.trim()) e.email = "Введите email";
    else if (!patterns.email.test(form.email.trim())) e.email = "Некорректный email";
    if (!form.login.trim()) e.login = "Введите логин";
    if (!form.password) e.password = "Введите пароль";
    else if (form.password.length < 8) e.password = "Минимум 8 символов";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await onRegister({
        fio: form.fio.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        login: form.login.trim(),
        password: form.password,
      });
      navigate("/login", { replace: true });
    } catch (err) {
      setServerError(err?.message || "Ошибка регистрации");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="Register">
      <h1>Регистрация</h1>
      <form onSubmit={handleSubmit}>
        <label>ФИО:</label>
        <input value={form.fio} onChange={(e) => setField("fio", e.target.value)} />
        {errors.fio && <div className="error">{errors.fio}</div>}
        <label>Телефон:</label>
        <input
          value={form.phone}
          onChange={(e) => setField("phone", e.target.value)}
          placeholder="+7(999)-123-45-67"
        />
        {errors.phone && <div className="error">{errors.phone}</div>}
        <label>Email:</label>
        <input value={form.email} onChange={(e) => setField("email", e.target.value)} />
        {errors.email && <div className="error">{errors.email}</div>}
        <label>Логин:</label>
        <input value={form.login} onChange={(e) => setField("login", e.target.value)} />
        {errors.login && <div className="error">{errors.login}</div>}
        <label>Пароль:</label>
        <input type="password" value={form.password} onChange={(e) => setField("password", e.target.value)} />
        {errors.password && <div className="error">{errors.password}</div>}
        {serverError && <div className="error">{serverError}</div>}
        <button type="submit" disabled={loading}>
          {loading ? "Регистрация..." : "Зарегистрироваться"}
        </button>
      </form>
      <div className="hint">
        У вас уже есть аккаунт? <Link to="/login">Войти</Link>
      </div>
    </div>
  );
}