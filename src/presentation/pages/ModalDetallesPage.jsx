import React from "react";
// ✅ Ruta corregida para salir de 'pages' e ir a 'components'
import { BtnCerrar } from "../components/BtnCerrar";
import "../styles/ModalDetalles.css";

export const ModalDetallesPage = ({ 
  libro, 
  onClose, 
  isFullScreen, 
  setIsFullScreen 
}) => {
  
  // 🛡️ PROTECCIÓN ANTI-PANTALLA EN BLANCO: 
  // Si libro es null o undefined, el componente no renderiza nada y evita el error.
  if (!libro) return null;

  return (
    <>
      <div className="detalles-overlay" onClick={onClose}>
        {/* e.stopPropagation evita que el modal se cierre al hacer clic dentro de la tarjeta */}
        <div className="detalles-container" onClick={(e) => e.stopPropagation()}>
          
          <BtnCerrar onClick={onClose} variante="oscuro" />
          
          <div className="detalles-content">
            {/* Sección Imagen */}
            <div className="detalles-izq" onClick={() => setIsFullScreen(true)}>
              <img 
                src={libro.imagen || "https://via.placeholder.com/300x400?text=Sin+Imagen"} 
                alt={libro.titulo} 
                className="img-full-view clickable" 
              />
              <div className="zoom-hint">🔍 Clic para ampliar</div>
            </div>
            
            {/* Sección Información */}
            <div className="detalles-der">
              <div className="user-owner-info">
                 <img 
                   src={libro.usuarioFoto || "https://via.placeholder.com/40"} 
                   alt="User" 
                   className="user-avatar-mini" 
                 />
                 <span>Publicado por: <strong>{libro.usuarioNombre || "Usuario"}</strong></span>
              </div>

              <span className="detalles-badge">{libro.categoria || "General"}</span>
              <h2>{libro.titulo || "Sin Título"}</h2>
              <p className="detalles-autor">✍️ {libro.autor || "Autor Desconocido"}</p>
              
              <div className="detalles-descripcion">
                <h4>Descripción:</h4>
                <p>{libro.descripcion || "No hay descripción disponible para este libro."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vista de imagen completa (Zoom) */}
      {isFullScreen && (
        <div className="fullscreen-overlay" onClick={() => setIsFullScreen(false)}>
          <BtnCerrar onClick={() => setIsFullScreen(false)} variante="claro" />
          <img 
            src={libro.imagen} 
            className="img-zoom" 
            alt="zoom" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </>
  );
};