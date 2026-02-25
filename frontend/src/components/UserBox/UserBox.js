import React from "react";
import "./UserBox.css";
import { Link, useNavigate } from "react-router-dom";

function UserBox({ isAuth, user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    if (onLogout) onLogout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="UserBox">
      {isAuth ? (
        <>
          <span className="userLogin">{user?.login}</span>
          <button type="button" onClick={handleLogout}>
            Выйти
          </button>
        </>
      ) : (
        <>
        <button><Link to="/login" className="btn">Вход</Link></button>
          
        <button><Link to="/register" className="btn">Регистрация</Link></button>  
        </>
      )}
    </div>
  );
}

export default UserBox;