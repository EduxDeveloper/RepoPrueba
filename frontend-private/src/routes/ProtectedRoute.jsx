/**
 * RUTA PROTEGIDA (PROTECTEDROUTE.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

/**
 * Componente que envuelve las páginas del panel de control administrativo.
 * Si el usuario no tiene sesión iniciada, lo redirige al formulario de Login.
 */
export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  // Si la verificación inicial del token en cookies sigue en curso
  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-900 text-white">
        {/* Spinner técnico animado */}
        <div className="relative h-16 w-16">
          <div className="absolute h-full w-full rounded-full border-4 border-slate-700"></div>
          <div className="absolute h-full w-full animate-spin rounded-full border-4 border-sertena-green border-t-transparent"></div>
        </div>
        <h3 className="mt-6 text-lg font-semibold tracking-wider text-slate-200">Clientes SERTENA</h3>
        <p className="mt-2 text-sm text-slate-400">Estableciendo canal de datos seguro...</p>
      </div>
    );
  }

  // Redirigir al Login si no está autenticado
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  // Si está autenticado, renderizar la subruta correspondiente
  return <Outlet />;
};

export default ProtectedRoute;
