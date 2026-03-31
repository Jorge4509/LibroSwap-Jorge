import React, { useState, useEffect } from "react";
import { Home as HomeVista } from "../pages/Home.jsx";

export const Home = () => {
  const [activeView, setActiveView] = useState('inicio');
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [librosPublicados, setLibrosPublicados] = useState([]);
  
  const [isRegistroOpen, setIsRegistroOpen] = useState(false); 
  const [isLoginOpen, setIsLoginOpen] = useState(false); 
  const [showAvisoModal, setShowAvisoModal] = useState(false);
  const [avisoMensaje, setAvisoMensaje] = useState("");
  const [selectedLibro, setSelectedLibro] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [libroEditando, setLibroEditando] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [libroAEliminar, setLibroAEliminar] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("usuarioActual");
    if (user) setUsuarioActual(JSON.parse(user));
    
    const books = localStorage.getItem("librosPublicados");
    if (books) setLibrosPublicados(JSON.parse(books));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuarioActual");
    setUsuarioActual(null);
    setActiveView('inicio'); 
  };

  const finalizarEdicion = (libroActualizado) => {
    const nuevosLibros = librosPublicados.map(l => l.id === libroActualizado.id ? libroActualizado : l);
    setLibrosPublicados(nuevosLibros);
    localStorage.setItem("librosPublicados", JSON.stringify(nuevosLibros));
    setLibroEditando(null);
    setShowSuccessModal(true);
  };

  const handlePublicar = (nuevoLibro) => {
    const actualizados = [nuevoLibro, ...librosPublicados];
    setLibrosPublicados(actualizados);
    localStorage.setItem("librosPublicados", JSON.stringify(actualizados));
    setActiveView('inicio');
  };

  const handleEliminar = () => {
    const n = librosPublicados.filter(l => l.id !== libroAEliminar.id);
    setLibrosPublicados(n);
    localStorage.setItem("librosPublicados", JSON.stringify(n));
    setIsModalOpen(false);
  };

  return (
    <HomeVista 
      states={{
        activeView, setActiveView,
        usuarioActual, setUsuarioActual,
        librosPublicados,
        isRegistroOpen, setIsRegistroOpen,
        isLoginOpen, setIsLoginOpen,
        showAvisoModal, setShowAvisoModal,
        avisoMensaje, setAvisoMensaje,
        selectedLibro, setSelectedLibro,
        isDetailsOpen, setIsDetailsOpen,
        libroEditando, setLibroEditando,
        showSuccessModal, setShowSuccessModal,
        isModalOpen, setIsModalOpen,
        libroAEliminar, setLibroAEliminar
      }}
      functions={{
        handleLogout,
        finalizarEdicion,
        handlePublicar,
        handleEliminar
      }}
    />
  );
};