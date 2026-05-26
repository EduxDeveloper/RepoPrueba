/**
 * CONTEXTO GLOBAL DE AUTENTICACIÓN (AUTHCONTEXT.JSX)
 * Clientes SERTENA - Frontend
 */

import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Verificar la sesión al arrancar la aplicación
  useEffect(() => {
    const verifySession = async () => {
      try {
        const response = await api.get('/auth/me');
        if (response.data?.success) {
          setUser(response.data.user);
          setIsAuthenticated(true);
        }
      } catch (error) {
        // Ignorar error silencioso si no hay sesión
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    verifySession();
  }, []);

  /**
   * Iniciar sesión en el sistema
   */
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data?.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        // Guardar token como fallback en localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success(response.data.message || '¡Acceso concedido exitosamente!');
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error al intentar iniciar sesión. Revise sus credenciales.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Registrar un nuevo usuario (Administrador inicial)
   */
  const register = async (formData) => {
    setLoading(true);
    try {
      // Registrar enviando FormData (soporta carga de avatar a Cloudinary)
      const response = await api.post('/auth/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data?.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('¡Registro e inicio de sesión exitosos!');
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error en el registro. Verifique los datos o si el correo ya existe.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Cerrar sesión en el servidor y limpiar estado
   */
  const logout = async () => {
    setLoading(true);
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Error al cerrar sesión en el servidor:', error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      toast.info('Sesión cerrada de manera segura.');
      setLoading(false);
    }
  };

  /**
   * Solicitar recuperación de contraseña (envío de email)
   */
  const forgotPassword = async (email) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/forgot-password', { email });
      if (response.data?.success) {
        toast.success(response.data.message);
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error al procesar recuperación de contraseña.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reestablecer contraseña usando el token
   */
  const resetPassword = async (token, password) => {
    setLoading(true);
    try {
      const response = await api.put(`/auth/reset-password/${token}`, { password });
      if (response.data?.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('¡Contraseña restablecida e inicio de sesión completado!');
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'El token es inválido o ha expirado.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Actualizar perfil de usuario
   */
  const updateProfile = async (formData) => {
    setLoading(true);
    try {
      const response = await api.put('/auth/update-profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data?.success) {
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('Perfil corporativo actualizado correctamente.');
        return { success: true };
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error al actualizar el perfil.';
      toast.error(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
