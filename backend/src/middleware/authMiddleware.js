/**
 * MIDDLEWARE DE AUTENTICACIÓN (JWT)
 * Clientes SERTENA - Backend
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware para proteger rutas. Verifica que exista un JWT válido en las cookies o cabeceras.
 */
const protect = async (req, res, next) => {
  let token;

  // 1. Intentar obtener el token desde las cookies
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  // 2. Fallback: Intentar obtener el token desde la cabecera Authorization (Bearer Token)
  else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Si no hay token, denegar acceso
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Acceso no autorizado. No se proporcionó ningún token.',
    });
  }

  try {
    // Verificar el token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'sertena_super_secret_jwt_key_2026_industrial_strength'
    );

    // Obtener los datos del usuario del token
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'El usuario asociado a este token ya no existe.',
      });
    }

    next(); // Continuar a la ruta
  } catch (error) {
    console.error('Error al verificar JWT:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Acceso no autorizado. Token no válido o expirado.',
    });
  }
};

/**
 * Middleware para autorizar roles específicos (ej. admin).
 * 
 * @param {...string} roles - Roles permitidos para acceder a la ruta
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `El rol (${req.user ? req.user.role : 'invitado'}) no está autorizado para acceder a este recurso.`,
      });
    }
    next();
  };
};

module.exports = {
  protect,
  authorizeRoles,
};
