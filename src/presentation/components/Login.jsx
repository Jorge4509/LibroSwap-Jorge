import React, { useState } from "react";
// Importamos la vista con un alias
import { Login as LoginVista } from "../pages/Login.jsx";

export const Login = ({ onClose, onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulación de login (esto luego irá a tu backend de Node/Express)
    const usuarioLogueado = {
      email: email,
      nombre: email.split('@')[0], 
      zona: "México",
      descripcion: "Usuario de LibroSwap"
    };
    
    onLogin(usuarioLogueado);
    onClose();
  };

  return (
    <LoginVista 
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
      onClose={onClose}
      onSwitchToRegister={onSwitchToRegister}
    />
  );
};