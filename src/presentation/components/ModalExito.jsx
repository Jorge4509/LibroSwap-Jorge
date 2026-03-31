import React from "react";
import "../styles/ModalExito.css";

export const ModalExito = ({ isOpen, onClose }) => {
  // El control de si se muestra o no vive aquí
  if (!isOpen) return null;

  return (
    <div className="modal-exito-overlay">
      <div className="modal-exito-card">
        
        {/* Círculo con el Check */}
        <div className="modal-exito-circle">
          <span className="modal-exito-check">✓</span>
        </div>

        {/* El mensaje que querías dejar fijo */}
        <h3 className="modal-exito-mensaje">
          ¡Guardado con éxito!
        </h3>

        {/* Botón de cierre */}
        <button className="modal-exito-btn" onClick={onClose}>
          OK
        </button>
        
      </div>
    </div>
  );
};