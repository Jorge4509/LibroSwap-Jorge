import React from "react";
import { BtnCerrar } from "../components/BtnCerrar"; 
import "../styles/PublicarLibros.css"; 

export const PublicarLibrosPage = ({ 
  formData, vistaPrevia, isFullScreen, fileInputRef, categorias, estados,
  setIsFullScreen, manejarCambioInput, manejarCambioImagen, enviarPublicacion, estaCompleto 
}) => {
  return (
    <div className="publicar-container">
      <div className="header-blue">
        <h2>📚 Publicar Libro</h2>
        <p>Completa la información para intercambiar tu libro</p>
      </div>

      <div className="form-content">
        <div className="upload-box" onClick={() => !vistaPrevia && fileInputRef.current.click()}>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={manejarCambioImagen} accept="image/*" />
          {vistaPrevia ? (
            <img src={vistaPrevia} className="img-preview-clickable" onClick={(e) => { e.stopPropagation(); setIsFullScreen(true); }} alt="Preview" />
          ) : (
            <div className="upload-placeholder">
              <span style={{fontSize: '60px'}}>📷</span>
              <p>Click para subir foto</p>
            </div>
          )}
        </div>

        <div className="grid-form">
          <div className="input-group">
            <label>Título</label>
            <input name="titulo" value={formData.titulo} onChange={manejarCambioInput} placeholder="Ej: El Principito" />
          </div>
          <div className="input-group">
            <label>Autor</label>
            <input name="autor" value={formData.autor} onChange={manejarCambioInput} placeholder="Ej: Antoine de Saint-Exupéry" />
          </div>

          <div className="input-group">
            <label>Categoría</label>
            <select name="categoria" value={formData.categoria} onChange={manejarCambioInput}>
              <option value="">Selecciona...</option>
              {categorias.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="input-group">
            <label>Estado del libro</label>
            <select name="estado" value={formData.estado} onChange={manejarCambioInput}>
              <option value="">Selecciona...</option>
              {estados.map(est => <option key={est} value={est}>{est}</option>)}
            </select>
          </div>

          <div className="input-group full-width">
            <label>Descripción</label>
            {/* 🛠️ name="descripcion" corregido para que coincida con la lógica */}
            <textarea 
              name="descripcion" 
              value={formData.descripcion} 
              onChange={manejarCambioInput} 
              placeholder="Cuéntanos más del libro..." 
              rows="4" 
            />
          </div>
        </div>

        <div className="publish-footer">
          <button 
            className={`btn-publish-final ${estaCompleto ? 'ready' : 'disabled'}`}
            onClick={enviarPublicacion}
            disabled={!estaCompleto}
          >
            {estaCompleto ? "🚀 Publicar Ahora" : "⚠️ Faltan campos"}
          </button>
        </div>
      </div>

      {isFullScreen && (
        <div className="fullscreen-overlay" onClick={() => setIsFullScreen(false)}>
          <BtnCerrar onClick={() => setIsFullScreen(false)} variante="claro" />
          <img src={vistaPrevia} className="img-zoom" alt="Zoom" />
        </div>
      )}
    </div>
  );
};