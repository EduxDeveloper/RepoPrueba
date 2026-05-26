/**
 * ENTRADA PRINCIPAL DEL SERVIDOR (INDEX.JS)
 * Clientes SERTENA - Backend
 */

// Cargar variables de entorno del archivo .env al inicio
require('dotenv').config();

const app = require('./app');
const connectDB = require('./src/config/db');

// Manejar excepciones no capturadas de forma preventiva
process.on('uncaughtException', (err) => {
  console.error('💥 Excepción no capturada (uncaughtException):', err.message);
  console.error(err.stack);
  console.log('Apagando el servidor debido a error no controlado...');
  process.exit(1);
});

// Conectar con la Base de Datos MongoDB
connectDB();

// Definición del puerto de escucha
const PORT = process.env.PORT || 5000;

// Inicialización del servidor HTTP Express
const server = app.listen(PORT, () => {
  console.log(`=============================================================`);
  console.log(`⚡ SERVIDOR INICIADO EN MODO: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔌 Puerto: http://localhost:${PORT}`);
  console.log(`📋 Salud del Sistema: http://localhost:${PORT}/api/health`);
  console.log(`=============================================================`);
});

// Manejar rechazos de promesas no controladas
process.on('unhandledRejection', (err) => {
  console.error('💥 Rechazo de promesa no controlado (unhandledRejection):', err.message);
  console.error(err.stack);
  console.log('Cerrando el servidor HTTP Express de forma controlada...');
  
  server.close(() => {
    process.exit(1);
  });
});
