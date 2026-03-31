import React from "react";
import "../styles/Navbar.css";

export const Navbar = ({ onOpenLogin, usuarioActual, onNavigate, currentView }) => {
  return (
    <nav className="navbar-glass">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo" onClick={() => onNavigate('inicio')}>
          Libro<span>Swap</span> 📚
        </div>

        {/* Acciones (Derecha) */}
        <div className="nav-actions">
          {usuarioActual ? (
            <div 
              className={`nav-user-profile ${currentView === 'perfil' ? 'active-profile' : ''}`}
              onClick={() => onNavigate('perfil')}
            >
              <div className="nav-avatar-mini">
                {usuarioActual.nombre?.charAt(0).toUpperCase()}
              </div>
              <span className="nav-username">{usuarioActual.nombre}</span>
            </div>
          ) : (
            <button className="nav-login-btn" onClick={onOpenLogin}>
              Registrarse ✨
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};