import React from "react";
import { Link } from "react-router-dom"; // 👈 Importamos Link
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">⚙ Proyecto CJJ</div>
      <ul className="navbar-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/crear">Crear</Link></li>
        <li><Link to="/editar/1">Editar</Link></li> {/* Ejemplo, luego usaremos id dinámico */}
      </ul>
    </nav>
  );
}
