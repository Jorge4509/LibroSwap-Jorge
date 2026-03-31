import React, { useState } from "react";
import { RegistroPage } from "../pages/RegistroPage.jsx";

export const RegistroLogic = ({ onClose, onLogin, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    zona: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Validaciones básicas
    if (!formData.nombre || !formData.email || !formData.password || !formData.zona) {
      setError("Todos los campos son obligatorios");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    // Simulación de registro exitoso
    const nuevoUsuario = {
      id: Date.now(),
      nombre: formData.nombre,
      email: formData.email,
      zona: formData.zona,
      fechaRegistro: new Date().toLocaleDateString(),
      descripcion: "¡Hola! Soy nuevo en LibroSwap."
    };

    // Guardar en localStorage (Simulando base de datos)
    const usuariosExistentes = JSON.parse(localStorage.getItem("usuarios") || "[]");
    usuariosExistentes.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuariosExistentes));

    // Loguear automáticamente al usuario
    onLogin(nuevoUsuario);
  };

  return (
    <RegistroPage 
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      error={error}
      onClose={onClose}
      onSwitchToLogin={onSwitchToLogin}
    />
  );
};