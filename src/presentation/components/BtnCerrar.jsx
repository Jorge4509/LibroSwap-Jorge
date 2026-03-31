import React from "react";
// Subimos UN nivel (../) para salir de components y entrar a styles
import "../styles/BtnCerrar.css"; 

export const BtnCerrar = ({ onClick, variante = "oscuro" }) => {
  return (
    <button 
      className={`btn-cerrar-universal ${variante}`} 
      onClick={(e) => {
        e.stopPropagation(); // Evita que el clic cierre capas de fondo por error
        onClick();
      }}
      aria-label="Cerrar"
    >
      &times;
    </button>
  );
};