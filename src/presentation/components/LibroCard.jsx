import React from "react";
import "../styles/LibroCard.css";

export const LibroCard = (props) => {
  // Extraemos las props necesarias y el resto de los datos del libro
  const { 
    titulo, 
    categoria, 
    descripcion, 
    imagen, 
    autor, 
    usuarioActual, 
    onNavigate, 
    onShowAviso,
    onShowDetails 
  } = props;

  const handleIntercambio = () => {
    if (!usuarioActual) {
      onShowAviso("¡Hola! Para solicitar un intercambio primero debes iniciar sesión.");
    } else {
      onNavigate('mensajeria');
    }
  };

  return (
    <div className="libro-card">
      <div className="card-header">
        <img src={imagen} alt={titulo} />
      </div>
      
      <div className="card-body">
        <div className="card-info">
          <h3>{titulo}</h3>
          {autor && <p style={{ fontSize: '0.8rem', color: '#666', margin: '5px 0' }}>✍️ {autor}</p>}
          <span className="badge">{categoria}</span>
          <p className="description-text">{descripcion}</p>
        </div>

        <div className="card-buttons">
          <button className="btn-swap" onClick={handleIntercambio}>
            🔄 Solicitar Intercambio
          </button>
          
          {/* 🔘 Al dar clic enviamos el objeto completo de props al modal de detalles */}
          <button className="btn-details" onClick={() => onShowDetails(props)}>
            ℹ️ Detalles
          </button>
        </div>
      </div>
    </div>
  );
};