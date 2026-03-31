import React from "react";
import "../styles/Login.css"; 

export const Login = ({ 
  email, 
  setEmail, 
  password, 
  setPassword, 
  handleSubmit, 
  onClose, 
  onSwitchToRegister 
}) => {
  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="login-close-btn" onClick={onClose}>&times;</button>
        
        <div className="login-header">
          <h2>👋 ¡Bienvenido!</h2>
          <p>Ingresa tus datos para continuar</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-input-box">
            <input 
              type="email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
            <label>Correo Electrónico</label>
          </div>

          <div className="login-input-box">
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <label>Contraseña</label>
          </div>

          <button type="submit" className="login-main-btn">Entrar</button>
          
          <p className="login-footer-text">
            ¿No tienes cuenta? <span onClick={onSwitchToRegister}>Regístrate aquí</span>
          </p>
        </form>
      </div>
    </div>
  );
};