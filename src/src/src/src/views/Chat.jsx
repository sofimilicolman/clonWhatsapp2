// src/views/Chat.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SettingsModal from '../components/SettingsModal';
import ContactPanel from '../components/ContactPanel'; // Componente de panel lateral

const Chat = () => {
  // Hooks necesarios
  const navigate = useNavigate();

  // 2. Controla la visibilidad del popup (Punto 2)
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 4. Controla el input del mensaje (para enviar)
  const [messageInput, setMessageInput] = useState('');

  const handleLogout = () => {
    // Limpia el estado de sesión y redirige al Login
    localStorage.removeItem('isLoggedIn');
    navigate('/', { replace: true });
  };

  const handleSendMessage = () => {
    if (messageInput.trim() !== '') {
      console.log('Mensaje enviado:', messageInput);
      // Lógica para agregar el mensaje al estado global (si usaras Context)
      setMessageInput(''); // Limpia el campo
    }
  };

  return (
    <div className="chat-container">

      {/* Panel lateral de contactos (Lo encapsulamos en un componente separado) */}
      <ContactPanel />

      <main className="chat-panel">
        <header className="chat-header">
          <div className="contact-details">
            <img src="assets/descarga.jpeg" alt="Avatar de Lolita" className="avatar" />
            <div>
              <h1 className="contact-name">Lolita Colman</h1>
              <p className="contact-status offline">última vez: hace 2 horas</p>
            </div>
          </div>
          <div className="chat-actions">
            {/* 2. Botón Settings: abre el popup */}
            <span
              onClick={() => setIsModalOpen(true)}
              style={{ cursor: 'pointer', marginRight: '15px' }}
              title="Ajustes"
            >
              ⚙️
            </span>

            {/* 3. Botón Ayuda: redirige a /help */}
            <span
              onClick={() => navigate('/help')}
              style={{ cursor: 'pointer', marginRight: '15px' }}
              title="Ayuda"
            >
              ❓
            </span>

            {/* Botón Logout (para probar las rutas protegidas) */}
            <span
              onClick={handleLogout}
              style={{ cursor: 'pointer' }}
              title="Cerrar Sesión"
            >
              🚪
            </span>
          </div>
        </header>

        <section className="messages-area">
          {/* Migración de los mensajes de tu HTML */}
          <div className="message sent">
            <p className="message-text">Hola Lolita, ¿Cómo estas yendo con el proyecto? ¿Pudiste hacer los cambios que te sugerí?</p>
            <span className="message-time">10:10 AM, hoy</span>
          </div>
          <div className="message received">
            <p className="message-text">Hola Feli, todo bien y vos?</p>
            <span className="message-time">10:12 AM, hoy</span>
          </div>
          <div className="message received">
            <p className="message-text">El proyecto lo termine hoy😁, estoy ultimando detalles.</p>
            <span className="message-time">10:15 AM, hoy</span>
          </div>
          <div className="message received">
            <img src="assets/WhatsApp Image 2025-08-12 at 15.12.32.jpeg" alt="imagen del proyecto" className="message-image" />
          </div>
        </section>

        <footer className="message-input-area">
          {/* 4. Input para mensajes controlado por el estado */}
          <input
            type="text"
            placeholder="Enviar un mensaje..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={(e) => { // Envío con tecla Enter
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
          />
          <button aria-label="Enviar mensaje" onClick={handleSendMessage}>➤</button>
        </footer>
      </main>

      {/* 2. El Modal de Configuración (Popup) */}
      <SettingsModal
        isVisible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Chat;