/**
 * HOOK PERSONALIZADO DE AUTENTICACIÓN (USEAUTH.JS)
 * Clientes SERTENA - Frontend
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Hook para obtener la sesión de usuario y las funciones de control de acceso.
 * Evita la importación repetitiva de useContext y AuthContext en las páginas.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro del componente AuthProvider');
  }
  return context;
};

export default useAuth;
