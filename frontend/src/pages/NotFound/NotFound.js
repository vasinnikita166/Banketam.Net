import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ padding: 16 }}>
      <h1>404 Страница не найдена</h1>
      <Link to="/">На главную</Link>
    </div>
  );
}
