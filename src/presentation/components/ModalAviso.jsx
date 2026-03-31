// src/components/ModalAviso.jsx
import React from "react";
import "../styles/ModalAviso.css";

export const ModalAviso = ({ isOpen, onClose, mensaje }) => {
  if (!isOpen) return null; // No renderiza nada si no está abierto

  return (
    <div className="aviso-overlay" onClick={onClose}>
      <div className="aviso-glass-card" onClick={(e) => e.stopPropagation()}>
        {/* El triángulo de advertencia amarillo */}
        <div className="aviso-icon-container">
          <div className="aviso-triangle">
            <span>!</span>
          </div>
        </div>
        
        {/* El mensaje dinámico */}
        <p className="aviso-text">{mensaje}</p>
        
        {/* El botón naranja de OK */}
        <button className="aviso-btn-ok" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
};