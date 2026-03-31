import React, { useState } from "react";
// ✅ Verifica que el archivo se llame exactamente ModalDetallesPage.jsx en tu carpeta
import { ModalDetallesPage } from "../pages/ModalDetallesPage.jsx";

export const ModalDetallesLogic = ({ libro, isOpen, onClose }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Si no está abierto o no hay libro, no renderizamos nada
  if (!isOpen || !libro) return null;

  return (
    <ModalDetallesPage 
      libro={libro}
      onClose={onClose}
      isFullScreen={isFullScreen}
      setIsFullScreen={setIsFullScreen} 
    />
  );
};