import React, { useState, useEffect } from "react";
// ✅ IMPORTANTE: Si ambos archivos están en la misma carpeta, usa "./"
// Si Vite sigue fallando, asegúrate de que el nombre del archivo sea exactamente PerfilUsuarioPage.jsx
import { PerfilUsuarioPage } from "../pages/PerfilUsuarioPage.jsx"; 

export const PerfilUsuarioLogic = ({ 
  usuarioActual, 
  onActualizarUsuario, 
  librosPublicados = [], 
  onEliminarLibro, 
  onEditarLibro,
  onLogout 
}) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [email, setEmail] = useState("");
  const [zona, setZona] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [fechaRegistro, setFechaRegistro] = useState("");

  useEffect(() => {
    const cargarDatos = () => {
      // 1. Intentar cargar desde las props (viene del Home)
      if (usuarioActual) {
        setNombre(usuarioActual.nombre || "");
        setDescripcion(usuarioActual.descripcion || "");
        setEmail(usuarioActual.email || "");
        setZona(usuarioActual.zona || "");
        setFechaRegistro(usuarioActual.fechaRegistro || "30/03/2026");
        return;
      }
      
      // 2. Si no hay props, intentar recuperar del LocalStorage
      const usuarioGuardado = localStorage.getItem("usuarioActual");
      if (usuarioGuardado) {
        try {
          const usuario = JSON.parse(usuarioGuardado);
          setNombre(usuario.nombre || "Usuario");
          setDescripcion(usuario.descripcion || "");
          setEmail(usuario.email || "");
          setZona(usuario.zona || "");
          setFechaRegistro(usuario.fechaRegistro || "30/03/2026");
        } catch (error) {
          console.error("Error al parsear el usuario del localStorage:", error);
        }
      }
    };
    
    cargarDatos();
  }, [usuarioActual]);

  const guardarCambios = () => {
    const usuarioActualizado = { 
      ...usuarioActual, 
      nombre, 
      descripcion, 
      email, 
      zona, 
      fechaRegistro 
    };
    
    // Guardamos en LocalStorage para persistencia
    localStorage.setItem("usuarioActual", JSON.stringify(usuarioActualizado));
    
    // Avisamos al Home del cambio
    if (onActualizarUsuario) {
      onActualizarUsuario(usuarioActualizado);
    }
    
    setIsEditing(false);
  };

  // Filtrar los libros: buscamos por cualquier campo que identifique al dueño
  const misLibros = librosPublicados.filter(libro => 
    libro.usuario === nombre || 
    libro.propietario === nombre || 
    libro.usuarioNombre === nombre
  );

  return (
    <PerfilUsuarioPage 
      nombre={nombre}
      setNombre={setNombre}
      descripcion={descripcion}
      setDescripcion={setDescripcion}
      email={email}
      zona={zona}
      setZona={setZona}
      isEditing={isEditing}
      setIsEditing={setIsEditing}
      fechaRegistro={fechaRegistro}
      misLibros={misLibros}
      guardarCambios={guardarCambios}
      onLogout={onLogout}
      onEditarLibro={onEditarLibro}
      onEliminarLibro={onEliminarLibro}
    />
  );
};