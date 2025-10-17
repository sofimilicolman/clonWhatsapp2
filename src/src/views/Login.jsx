// src/views/Login.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // Hook de React para manejar la navegación
  const navigate = useNavigate();
  // Hook para el estado local del input (aunque no se use para validar, es buena práctica)
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    // Simulación de login exitoso
    if (username.trim()) {
      // **Punto 1:** Guardar el estado de sesión
      localStorage.setItem('isLoggedIn', 'true');
      alert(`Bienvenido, ${username}!`);
      // **Punto 1:** Redirigir a la ruta protegida /chat
      navigate('/chat', { replace: true });
    } else {
      alert('Por favor ingresa un nombre.');
    }
  };

  return (
    // *Este es un diseño simplificado para el login*
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f0f2f5' }}>
      <h1>Clon de WhatsApp</h1>
      <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2>Iniciar Sesión</h2>
        <input
          type="text"
          placeholder="Ingresa tu nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', marginBottom: '10px', width: '250px' }}
        />
        <button onClick={handleLogin} style={{ padding: '10px', width: '100%', backgroundColor: '#128c7e', color: 'white', border: 'none', borderRadius: '4px' }}>
          Entrar al Chat
        </button>
      </div>
    </div>
  );
};

export default Login;