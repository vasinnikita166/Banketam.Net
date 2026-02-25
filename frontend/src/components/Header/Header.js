import React from "react";
import "./Header.css";
import UserBox from "../UserBox/UserBox";
import logo from "../../assets/images/logo.svg"
import { useNavigate } from "react-router-dom";

function Header({ isAuth, user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="Header">
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="logo" />
      </div>

      <ul>
        <li onClick={() => navigate("/")}>Главная</li>
        <li onClick={() => navigate("/cabinet")}>Кабинет</li>
        {user?.login === "Admin26" && (
          <li onClick={() => navigate("/admin")}>Админ</li>
        )}
      </ul>

      <UserBox isAuth={isAuth} user={user} onLogout={onLogout} />
    </div>
  );
}

export default Header;