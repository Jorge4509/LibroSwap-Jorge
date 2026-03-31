import React from "react";
import "../styles/Registro.css"; 

export const RegistroPage = ({ 
  formData, 
  handleChange, 
  handleSubmit, 
  error, 
  onClose, 
  onSwitchToLogin 
}) => {
  return (
    <div className="registro-overlay"> {/* ✅ Antes decía modal-overlay */}
      <div className="registro-glass-card"> {/* ✅ Antes decía auth-modal */}
        <button className="registro-close-btn" onClick={onClose}>&times;</button>
        
        <div className="registro-header">
          <h2>Crear Cuenta 📚</h2>
          <p className="subtitle">Únete a la comunidad de <span>LibroSwap</span></p>
        </div>

        {error && <div className="error-message" style={{color: 'red', marginTop: '10px'}}>{error}</div>}

        <form onSubmit={handleSubmit} className="registro-form">
          
          <div className="registro-input-box">
            <input 
              type="text" 
              name="nombre" 
              value={formData.nombre} 
              onChange={handleChange} 
              required
              placeholder=" " 
            />
            <label>Nombre Completo</label>
          </div>

          <div className="registro-input-box">
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required
              placeholder=" " 
            />
            <label>Correo Electrónico</label>
          </div>

          <div className="registro-input-box">
            <input 
              type="text" 
              name="zona" 
              value={formData.zona} 
              onChange={handleChange} 
              className="zona-input"
              required
              placeholder="Ej. Suchiapa, Chiapas" 
            />
            <label>Zona / Ciudad</label>
          </div>

          <div className="registro-input-box">
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required
              placeholder=" " 
            />
            <label>Contraseña</label>
          </div>

          <div className="registro-input-box">
            <input 
              type="password" 
              name="confirmPassword" 
              value={formData.confirmPassword} 
              onChange={handleChange} 
              required
              placeholder=" " 
            />
            <label>Confirmar Contraseña</label>
          </div>

          <button type="submit" className="registro-main-btn">Registrarse</button>
        </form>

        <p className="registro-footer-text">
          ¿Ya tienes cuenta? <span onClick={onSwitchToLogin}>Inicia sesión aquí</span>
        </p>
      </div>
    </div>
  );
};