// src/components/ContactPanel.jsx

import React, { useState } from 'react';

// Datos de contactos migrados de tu HTML (pueden venir de un estado global o de una API)
const initialContacts = [
  { name: "Rony vecino", status: "online", lastSeen: "en línea", isActive: false },
  { name: "feli", status: "online", lastSeen: "en línea", isActive: true },
  { name: "rufina", status: "offline", lastSeen: "ult. vez ayer", isActive: false },
  { name: "Lolita", status: "offline", lastSeen: "ult. vez 6 de agosto", isActive: false },
  { name: "Arturo", status: "online", lastSeen: "en línea", isActive: false },
  { name: "Charly", status: "offline", lastSeen: "ult. vez Oct 28", isActive: false },
  { name: "kento", status: "offline", lastSeen: "ult. vez junio 5", isActive: false },
];

const ContactPanel = () => {
  // 4. Lógica de búsqueda
  const [searchTerm, setSearchTerm] = useState('');

  // Filtra la lista de contactos en base al término de búsqueda
  const filteredContacts = initialContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="contacts-panel">
      <header className="panel-header">
        <div className="search-container">
          {/* Input controlado para la búsqueda */}
          <input
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <nav className="contact-list">
        <ul>
          {/* Mapea la lista de contactos para renderizarlos */}
          {filteredContacts.map((contact, index) => (
            <li
              key={index}
              className={`contact-item ${contact.isActive ? 'active' : ''}`}
            // Lógica de selección de chat iría aquí
            >
              <img src="assets/descarga.jpeg" alt={`Avatar de ${contact.name}`} className="avatar" />
              <div className="contact-info">
                <p className="contact-name">{contact.name}</p>
                <p className={`contact-status ${contact.status}`}>{contact.lastSeen}</p>
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default ContactPanel;