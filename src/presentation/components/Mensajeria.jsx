import React from 'react';
import '../styles/Mensajeria.css';
import { 
  IoMdSend, 
  IoMdAttach, 
  IoMdHappy, 
  IoMdMic, 
  IoMdSearch, 
  IoMdMore, 
  IoMdLogOut 
} from "react-icons/io";

const Mensajeria = () => {
  const chats = Array(5).fill({
    nombre: "ХОРХЕ МИГЕЛЬ",
    libro: "LIBRO DEL SUEÑO",
    hora: "10:40am"
  });

  return (
    <div className="chat-container">
      {/* Sidebar Izquierda */}
      <aside className="chat-sidebar">
        <header className="sidebar-header">
          <div className="logo-section">
            <div className="logo-icon">📖</div>
            <h2>LibroSwap</h2>
          </div>
          <IoMdLogOut className="logout-icon" />
        </header>

        <div className="search-bar">
          <IoMdSearch className="search-icon" />
          <input type="text" placeholder="Buscar por nombre o autor..." />
        </div>

        <div className="chat-list">
          {chats.map((chat, index) => (
            <div key={index} className="chat-item">
              <div className="avatar-placeholder chat-avatar"></div>
              <div className="chat-info">
                <h4>{chat.nombre}</h4>
                <p>{chat.libro}</p>
              </div>
              <span className="chat-time">{chat.hora}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Ventana de Chat Principal */}
      <main className="chat-window">
        <header className="chat-header">
          <div className="user-active">
            <div className="avatar-placeholder header-avatar"></div>
            <div className="user-details">
              <h3>ХОРХЕ МИГЕЛЬ</h3>
              <span>Se conectó a las 11:00pm</span>
            </div>
          </div>
          <IoMdMore className="more-icon" />
        </header>

        <div className="messages-area">
          <div className="message received">
            <div className="avatar-placeholder msg-avatar"></div>
            <div className="bubble">Antonov</div>
          </div>

          <div className="message sent">
            <div className="bubble">TU</div>
            <div className="avatar-placeholder msg-avatar"></div>
          </div>

          <div className="message received">
            <div className="avatar-placeholder msg-avatar"></div>
            <div className="bubble audio-placeholder">
              <span>▶</span> <hr />
            </div>
          </div>

          <div className="message sent">
            <div className="image-attachment">
               <img src="https://via.placeholder.com/200x120" alt="Libros" />
            </div>
            <div className="avatar-placeholder msg-avatar"></div>
          </div>
        </div>

        <footer className="chat-input-area">
          <div className="input-actions">
            <IoMdAttach className="input-icon" />
            <IoMdHappy className="input-icon" />
          </div>
          <input type="text" placeholder="Escribe un mensaje..." className="main-input" />
          <IoMdMic className="mic-icon" />
        </footer>
      </main>
    </div>
  );
};

export default Mensajeria;