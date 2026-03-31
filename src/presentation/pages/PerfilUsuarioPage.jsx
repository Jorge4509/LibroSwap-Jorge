import React from "react";
import "../styles/PerfilUsuario.css";

export const PerfilUsuarioPage = ({
  nombre, setNombre,
  descripcion, setDescripcion,
  email,
  zona, setZona,
  isEditing, setIsEditing,
  fechaRegistro,
  misLibros,
  guardarCambios,
  onLogout,
  onEditarLibro,
  onEliminarLibro
}) => {
  return (
    <div className="perfil-container">
      <div className="perfil-card">
        
        <div className="perfil-header-info">
          <div className="perfil-main-data">
            <div className="avatar-circle">{nombre?.charAt(0) || "?"}</div>
            <div className="text-info">
              {isEditing ? (
                <>
                  <input 
                    className="edit-input" 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    placeholder="Tu nombre"
                  />
                  <input 
                    className="edit-input" 
                    value={zona} 
                    onChange={(e) => setZona(e.target.value)} 
                    placeholder="Tu zona (ej: México, Chiapas)"
                    style={{ marginTop: '10px' }}
                  />
                </>
              ) : (
                <>
                  <h2>{nombre || "Usuario"}</h2>
                  <p className="perfil-zona">📍 {zona || "Ubicación no especificada"}</p>
                </>
              )}
              <p>{email || "email@ejemplo.com"}</p>
              <p>Miembro desde {fechaRegistro}</p>
            </div>
          </div>

          <div className="perfil-actions-header">
            <button className="btn-logout-perfil" onClick={onLogout}>
              Cerrar Sesión 🚪
            </button>
            <button className="btn-edit" onClick={() => isEditing ? guardarCambios() : setIsEditing(true)}>
              {isEditing ? "Guardar Cambios" : "Editar Perfil"}
            </button>
          </div>
        </div>

        <div className="perfil-bio">
          <h3>Sobre mí</h3>
          {isEditing ? (
            <textarea 
              className="edit-textarea" 
              value={descripcion} 
              onChange={(e) => setDescripcion(e.target.value)} 
              rows="4"
            />
          ) : (
            <p>{descripcion || "Sin descripción"}</p>
          )}
        </div>

        <div className="perfil-historial">
          <h3>Mis Publicaciones</h3>
          <div className="historial-list">
            {misLibros.length === 0 ? (
              <div className="empty-state">
                <p>No has publicado libros aún</p>
                <p>¡Anímate a subir tu primer libro! 📚</p>
              </div>
            ) : (
              misLibros.map(libro => (
                <div key={libro.id} className="historial-item">
                  <div className="item-info">
                    <strong>{libro.titulo}</strong>
                    <span>{libro.fechaPublicacion || "Reciente"}</span>
                    
                    <div className="book-actions-btns">
                      <button onClick={() => onEditarLibro(libro)} className="btn-action-edit">
                        ✏️ Editar
                      </button>
                      <button onClick={() => onEliminarLibro(libro)} className="btn-action-delete">
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                  
                  <span className={`status-badge ${libro.estadoPublicacion?.toLowerCase() || 'publicado'}`}>
                    {libro.estadoPublicacion || "Publicado"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};