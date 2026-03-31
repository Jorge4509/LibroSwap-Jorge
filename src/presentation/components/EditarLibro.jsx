import React, { useState, useRef } from "react";
// Importamos la vista desde la carpeta de páginas
import { EditarLibro as EditarLibroVista } from "../pages/EditarLibro.jsx";

export const EditarLibro = ({ libro, onGuardarCambios, onCancelar }) => {
  const [formData, setFormData] = useState({
    titulo: libro.titulo || "",
    autor: libro.autor || "",
    categoria: libro.categoria || "",
    estado: libro.estado || "",
    descripcion: libro.descripcion || "",
  });

  const [vistaPrevia, setVistaPrevia] = useState(libro.imagen || null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const categorias = ["Ficción", "No Ficción", "Ciencia", "Historia", "Tecnología", "Arte", "Literatura", "Infantil"];
  const estados = ["Nuevo", "Como nuevo", "Buen estado", "Aceptable"];

  const manejarCambioImagen = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("❌ La imagen no debe exceder los 5MB");
        return;
      }
      setVistaPrevia(URL.createObjectURL(file));
      setError("");
    }
  };

  const manejarCambioInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const manejarGuardar = () => {
    if (!formData.titulo || !formData.autor || !formData.categoria || !formData.estado || !formData.descripcion) {
      setError("⚠️ Todos los campos son obligatorios");
      return;
    }

    const libroActualizado = {
      ...libro,
      ...formData,
      imagen: vistaPrevia,
    };

    onGuardarCambios(libroActualizado);
  };

  return (
    <EditarLibroVista
      formData={formData}
      vistaPrevia={vistaPrevia}
      error={error}
      fileInputRef={fileInputRef}
      categorias={categorias}
      estados={estados}
      manejarCambioImagen={manejarCambioImagen}
      manejarCambioInput={manejarCambioInput}
      manejarGuardar={manejarGuardar}
      onCancelar={onCancelar}
    />
  );
};