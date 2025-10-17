
import React from 'react';
import ReactDOM from 'react-dom/client';
import RouterApp from './RouterApp.jsx'; // 👈 ASEGÚRATE DE QUE LA RUTA SEA CORRECTA
import './style.css'; // 👈 Importa tu CSS

// Asegúrate de que tu HTML de Vite/create-react-app tenga un div con id="root"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterApp />
  </React.StrictMode>,
)