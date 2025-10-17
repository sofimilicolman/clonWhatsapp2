// src/components/ProtectedRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Verifica si el valor guardado es 'true'
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // Si está logueado, muestra el contenido hijo (<Chat />)
  // Si NO está logueado, redirige a la ruta principal (Login)
  return isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;