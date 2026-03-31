import React, { useState, useRef } from "react";
import { PublicarLibrosPage } from "../pages/PublicarLibrosPage";

export const PublicarLibrosLogic = ({ onPublicarLibro, usuarioActual }) => {
  const [formData, setFormData] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    estado: "",
    descripcion: "", 
  });
  
  const [vistaPrevia, setVistaPrevia] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const fileInputRef = useRef(null);

  const categorias = ["Ficción", "No Ficción", "Ciencia", "Historia", "Infantil", "Terror", "Aventura"];
  const estados = ["Nuevo", "Como nuevo", "Buen estado", "Aceptable"];

  const manejarCambioInput = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const manejarCambioImagen = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVistaPrevia(URL.createObjectURL(file));
    }
  };

  const enviarPublicacion = () => {
    const nuevoLibro = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      imagen: vistaPrevia,
      
      // 🛠️ CORRECCIÓN AQUÍ: 
      // Usamos 'usuario' y 'propietario' para que coincida con el filtro de tu PerfilUsuario.jsx
      usuario: usuarioActual?.nombre || "Jorge", 
      propietario: usuarioActual?.nombre || "Jorge",
      usuarioNombre: usuarioActual?.nombre || "Jorge", // Dejamos este por si acaso lo usas en LibroCard
      
      usuarioFoto: usuarioActual?.foto || null,
      fechaPublicacion: new Date().toLocaleDateString(), // Formato más limpio para el perfil
      estadoPublicacion: "Publicado" // Para que aparezca el badge verde en el perfil
    };

    if (onPublicarLibro) {
      onPublicarLibro(nuevoLibro);
      
      // Opcional: Limpiar el formulario después de publicar
      setFormData({ titulo: "", autor: "", categoria: "", estado: "", descripcion: "" });
      setVistaPrevia(null);
    }
  };

  const estaCompleto = formData.titulo && formData.autor && formData.categoria && formData.estado && vistaPrevia;

  return (
    <PublicarLibrosPage 
      formData={formData}
      vistaPrevia={vistaPrevia}
      isFullScreen={isFullScreen}
      fileInputRef={fileInputRef}
      categorias={categorias}
      estados={estados}
      setIsFullScreen={setIsFullScreen}
      manejarCambioInput={manejarCambioInput}
      manejarCambioImagen={manejarCambioImagen}
      enviarPublicacion={enviarPublicacion}
      estaCompleto={estaCompleto}
    />
  );
};