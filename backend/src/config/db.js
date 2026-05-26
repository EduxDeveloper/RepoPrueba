/**
 * CONFIGURACIÓN DE CONEXIÓN A MONGOOSE (BASE DE DATOS)
 * Clientes SERTENA - Backend
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sertena_clientes', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`🚀 MongoDB conectado correctamente en: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error al conectar a MongoDB: ${error.message}`);
    process.exit(1); // Detiene la ejecución si falla la conexión
  }
};

module.exports = connectDB;
