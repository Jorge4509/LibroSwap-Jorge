import React from "react";
import "../styles/BottomNav.css"; 

// 1. Recibimos usuarioActual como prop
export const BottomNav = ({ onNavigate, currentView, usuarioActual }) => {
  return (
    <nav className="top-navigation-bar">
      <div className="nav-container-horizontal">
        <div className="nav-main-group">
          <button 
            className={`nav-btn ${currentView === 'inicio' ? 'active' : ''}`} 
            onClick={() => onNavigate('inicio')}
          >
            🏠 <span>Libros</span>
          </button>

          <button 
            className={`nav-btn ${currentView === 'mensajeria' ? 'active' : ''}`} 
            onClick={() => onNavigate('mensajeria')}
          >
            💬 <span>Mensajería</span>
          </button>

          {/* 2. Lógica de deshabilitado: si no hay usuario, se añade la clase 'disabled' */}
          <button 
            className={`nav-btn ${currentView === 'publicar' ? 'active' : ''} ${!usuarioActual ? 'disabled' : ''}`} 
            onClick={() => usuarioActual && onNavigate('publicar')}
            disabled={!usuarioActual}
            title={!usuarioActual ? "Debes iniciar sesión para publicar" : ""}
          >
            ➕ <span>Publicar</span>
          </button>

          <button 
            className={`nav-btn ${currentView === 'favoritos' ? 'active' : ''}`} 
            onClick={() => onNavigate('favoritos')}
          >
            ❤️ <span>Me gusta</span>
          </button>
        </div>
      </div>
    </nav>
  );
};