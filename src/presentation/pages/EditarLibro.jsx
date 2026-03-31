import React from "react";
import "../styles/PublicarLibros.css"; 
import "../styles/EditarLibro.css";

export const EditarLibro = ({
  formData,
  vistaPrevia,
  error,
  fileInputRef,
  categorias,
  estados,
  manejarCambioImagen,
  manejarCambioInput,
  manejarGuardar,
  onCancelar
}) => {
  return (
    <div className="publicar-container editar-libro-container">
      <div className="header-blue">
        <h2>✏️ Editar Libro</h2>
        <p>Modifica la información de tu publicación</p>
      </div>

      <div className="form-content">
        {error && <div className="error-message">{error}</div>}

        <div className="form-section">
          <label>📸 Imagen del Libro</label>
          <div className="upload-box-editar" onClick={() => fileInputRef.current.click()}>
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={manejarCambioImagen} 
            />
            <div>
              <img src={vistaPrevia} alt="Preview" className="img-preview-edit" />
              <p className="upload-hint">Haz clic para cambiar la imagen</p>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="grid-form">
            <div className="input-group">
              <label>Título del libro *</label>
              <input type="text" name="titulo" value={formData.titulo} onChange={manejarCambioInput} />
            </div>
            <div className="input-group">
              <label>Autor *</label>
              <input type="text" name="autor" value={formData.autor} onChange={manejarCambioInput} />
            </div>
            <div className="input-group">
              <label>Categoría *</label>
              <select name="categoria" value={formData.categoria} onChange={manejarCambioInput}>
                {categorias.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label>Estado del libro *</label>
              <select name="estado" value={formData.estado} onChange={manejarCambioInput}>
                {estados.map(est => <option key={est} value={est}>{est}</option>)}
              </select>
            </div>
            <div className="input-group full-width">
              <label>Descripción *</label>
              <textarea name="descripcion" rows="4" value={formData.descripcion} onChange={manejarCambioInput} />
            </div>
          </div>
        </div>

        <div className="editar-footer">
          <button className="btn-cancelar-edit" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="btn-guardar-edit" onClick={manejarGuardar}>
            💾 Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};