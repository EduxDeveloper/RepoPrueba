/**
 * INSTANCIA DE AXIOS CONFIGURADA
 * Clientes SERTENA - Frontend
 */

import axios from 'axios';

// Crear instancia dedicada de Axios para conectar con el backend Express
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // URL local del backend
  withCredentials: true, // HABILITA el envío y recepción de cookies en peticiones CORS cruzadas
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor opcional para inyectar token desde localStorage si existiera en cabecera
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de respuesta para manejar errores de autorización de forma global
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el backend retorna 401 (Token inválido, expirado o inexistente)
    if (error.response && error.response.status === 401) {
      // Limpiar datos locales obsoletos
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Opcional: Redirigir al login si no estamos en páginas públicas
      const path = window.location.pathname;
      if (path.startsWith('/admin') && path !== '/admin/login') {
        window.location.href = '/admin/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
