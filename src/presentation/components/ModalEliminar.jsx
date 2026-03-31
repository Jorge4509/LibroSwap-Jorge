// components/ModalEliminar.jsx
import React from "react";
import "../styles/ModalEliminar.css";

export const ModalEliminar = ({ isOpen, onClose, onConfirm, nombreLibro }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3 className="modal-title">
          ¿Está seguro de que desea eliminar el Libro "{nombreLibro}"?
        </h3>
        <div className="modal-actions">
          <button className="btn-cancelar" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-eliminar-modal" onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};