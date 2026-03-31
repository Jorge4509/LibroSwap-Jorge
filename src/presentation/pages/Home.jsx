import React, { useState, useEffect } from "react";
// Importación de componentes
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { LibroCard } from "../components/LibroCard"; 
import { BottomNav } from "../components/BottomNav"; 
import { RegistroLogic as Registro } from "../components/RegistroLogic"; 
import { Login } from "../components/Login";
import { PerfilUsuarioLogic as PerfilUsuario } from "../components/PerfilUsuarioLogic";
import { PublicarLibrosLogic as PublicarLibros } from "../components/PublicarLibrosLogic"; 
import { ModalEliminar } from "../components/ModalEliminar";
import { EditarLibro } from "../components/EditarLibro";
import { ModalExito } from "../components/ModalExito";
import { ModalAviso } from "../components/ModalAviso";
import { ModalDetallesLogic as ModalDetalles } from "../components/ModalDetallesLogic.jsx";

export const Home = ({ states: externalStates, functions: externalFunctions }) => {
  // --- LÓGICA INTERNA (El "Plan B" para que no truene si viene de App.jsx) ---
  const [internalActiveView, setInternalActiveView] = useState('inicio');
  const [internalUsuarioActual, setInternalUsuarioActual] = useState(null);
  const [internalLibros, setInternalLibros] = useState([]);
  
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

  // Cargar datos al iniciar
  useEffect(() => {
    if (!externalStates) {
      const user = localStorage.getItem("usuarioActual");
      if (user) setInternalUsuarioActual(JSON.parse(user));
      const books = localStorage.getItem("librosPublicados");
      if (books) setInternalLibros(JSON.parse(books));
    }
  }, [externalStates]);

  // --- SELECCIÓN DE DATOS (Usa los externos si existen, si no, los internos) ---
  const activeView = externalStates?.activeView || internalActiveView;
  const setActiveView = externalStates?.setActiveView || setInternalActiveView;
  const usuarioActual = externalStates?.usuarioActual || internalUsuarioActual;
  const setUsuarioActual = externalStates?.setUsuarioActual || setInternalUsuarioActual;
  const librosPublicados = externalStates?.librosPublicados || internalLibros;

  // --- FUNCIONES DE ACCIÓN ---
  const handleLogout = externalFunctions?.handleLogout || (() => {
    localStorage.removeItem("usuarioActual");
    setInternalUsuarioActual(null);
    setInternalActiveView('inicio');
  });

  const finalizarEdicion = externalFunctions?.finalizarEdicion || ((libroActualizado) => {
    const nuevos = librosPublicados.map(l => l.id === libroActualizado.id ? libroActualizado : l);
    if (!externalStates) {
      setInternalLibros(nuevos);
      localStorage.setItem("librosPublicados", JSON.stringify(nuevos));
    }
    setLibroEditando(null);
    setShowSuccessModal(true); // 👈 El Modal de éxito que arreglamos
  });

  const handlePublicar = externalFunctions?.handlePublicar || ((nuevo) => {
    const actualizados = [nuevo, ...librosPublicados];
    setInternalLibros(actualizados);
    localStorage.setItem("librosPublicados", JSON.stringify(actualizados));
    setInternalActiveView('inicio');
  });

  const handleEliminar = externalFunctions?.handleEliminar || (() => {
    const n = librosPublicados.filter(l => l.id !== libroAEliminar.id);
    setInternalLibros(n);
    localStorage.setItem("librosPublicados", JSON.stringify(n));
    setIsModalOpen(false);
  });

  // --- RENDERIZADO ---
  const renderContent = () => {
    if (libroEditando) {
      return <EditarLibro libro={libroEditando} onGuardarCambios={finalizarEdicion} onCancelar={() => setLibroEditando(null)} />;
    }

    switch(activeView) {
      case 'inicio': 
        return (
          <div className="libros-grid">
            {librosPublicados.length > 0 ? (
              librosPublicados.map(l => (
                <LibroCard 
                  key={l.id} 
                  {...l} 
                  usuarioActual={usuarioActual}
                  onNavigate={setActiveView}
                  onShowAviso={(msg) => { setAvisoMensaje(msg); setShowAvisoModal(true); }}
                  onShowDetails={(libro) => { setSelectedLibro(libro); setIsDetailsOpen(true); }}
                />
              ))
            ) : (
              <p style={{textAlign: 'center', gridColumn: '1/-1', color: '#666'}}>No hay libros disponibles todavía. 📚</p>
            )}
          </div>
        );
      case 'publicar': 
        return <PublicarLibros onPublicarLibro={handlePublicar} usuarioActual={usuarioActual} />;
      case 'perfil': 
        return (
          <PerfilUsuario 
            usuarioActual={usuarioActual} 
            librosPublicados={librosPublicados} 
            onActualizarUsuario={setUsuarioActual}
            onEditarLibro={(l) => setLibroEditando(l)} 
            onEliminarLibro={(l) => {setLibroAEliminar(l); setIsModalOpen(true);}} 
            onLogout={handleLogout} 
          />
        );
      default: return null;
    }
  };

  return (
    <div className="home-page">
      <Navbar 
        onOpenLogin={() => setIsLoginOpen(true)} 
        usuarioActual={usuarioActual} 
        onNavigate={(v) => {setLibroEditando(null); setActiveView(v);}}
        currentView={activeView}
      />
      <BottomNav 
        onNavigate={(v) => {setLibroEditando(null); setActiveView(v);}} 
        currentView={activeView} 
        usuarioActual={usuarioActual} 
      />
      
      {activeView === 'inicio' && !libroEditando && <Hero />}
      
      <main style={{ padding: '0px 50px 80px 50px' }}>
        {renderContent()}
      </main>

      <ModalDetalles isOpen={isDetailsOpen} libro={selectedLibro} onClose={() => setIsDetailsOpen(false)} />
      <ModalAviso isOpen={showAvisoModal} mensaje={avisoMensaje} onClose={() => setShowAvisoModal(false)} />
      
      {isRegistroOpen && (
        <Registro 
          onClose={() => setIsRegistroOpen(false)} 
          onLogin={(u) => { setUsuarioActual(u); localStorage.setItem("usuarioActual", JSON.stringify(u)); setIsRegistroOpen(false); setActiveView('perfil'); }} 
          onSwitchToLogin={() => { setIsRegistroOpen(false); setIsLoginOpen(true); }}
        />
      )}
      {isLoginOpen && (
        <Login 
          onClose={() => setIsLoginOpen(false)} 
          onLogin={(u) => { setUsuarioActual(u); localStorage.setItem("usuarioActual", JSON.stringify(u)); setIsLoginOpen(false); setActiveView('perfil'); }}
          onSwitchToRegister={() => { setIsLoginOpen(false); setIsRegistroOpen(true); }}
        />
      )}

      {/* MODAL DE ÉXITO ACTUALIZADO */}
      <ModalExito isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} />
      
      <ModalEliminar isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} nombreLibro={libroAEliminar?.titulo} onConfirm={handleEliminar} />
    </div>
  );
};