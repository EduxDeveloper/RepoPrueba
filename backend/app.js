/**
 * CONFIGURACIÓN DE EXPRESS (APP.JS)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

// Cargar enrutadores
const authRoutes = require('./src/routes/authRoutes');
const brandRoutes = require('./src/routes/brandRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const employeeRoutes = require('./src/routes/employeeRoutes');
const modelRoutes = require('./src/routes/modelRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();

// MIDDLEWARES GLOBALES

// 1. CORS: Configuración adaptada para permitir intercambio de Cookies HTTP-only
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true, // Crucial para permitir que el cliente guarde las cookies de sesión
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);

// 2. Parsers de peticiones
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Parser de Cookies firmado
app.use(cookieParser(process.env.COOKIE_SECRET || 'sertena_cookie_secret_secure_992211'));

// RUTAS PRINCIPALES DE LA API
app.use('/api/auth', authRoutes);
app.use('/api/brands', brandRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/models', modelRoutes);
app.use('/api/users', userRoutes);

// Ruta de diagnóstico del sistema
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Servidor de Clientes SERTENA funcionando al 100%',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Manejador global para rutas inexistentes (404)
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `La ruta solicitada (${req.originalUrl}) no existe en este servidor industrial.`,
  });
});

// Manejador global de excepciones/errores (500)
app.use((err, req, res, next) => {
  console.error('💥 Error global detectado:', err);
  
  // Manejo de errores específicos de Multer o Cloudinary
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'La imagen excede el límite máximo permitido de 5MB.',
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Ocurrió un error inesperado en el servidor al procesar su solicitud.',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});

module.exports = app;
