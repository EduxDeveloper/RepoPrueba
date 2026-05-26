/**
 * UTILIDAD DE FIRMA DE JWT Y ENVÍO DE COOKIES
 * Clientes SERTENA - Backend
 */

const jwt = require('jsonwebtoken');

/**
 * Crea un token JWT, lo configura en una cookie HTTP-only segura y envía la respuesta HTTP.
 * 
 * @param {object} user - El objeto del usuario autenticado
 * @param {number} statusCode - Código de estado HTTP (200, 201, etc.)
 * @param {object} res - Objeto de respuesta Express
 * @param {string} message - Mensaje descriptivo de éxito
 */
const sendToken = (user, statusCode, res, message) => {
  // Generar token JWT con el id del usuario
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || 'sertena_super_secret_jwt_key_2026_industrial_strength',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  // Configuración de la cookie segura
  const cookieOptions = {
    expires: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000 // Expira en 7 días
    ),
    httpOnly: true, // Protege contra ataques XSS de lectura JS
    secure: process.env.NODE_ENV === 'production', // true solo en producción (https)
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // Requerido para cookies cross-domain
  };

  // Remover la contraseña de la respuesta JSON
  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    image: user.image,
    createdAt: user.createdAt,
  };

  res
    .status(statusCode)
    .cookie('token', token, cookieOptions)
    .json({
      success: true,
      message,
      token,
      user: userData,
    });
};

module.exports = sendToken;
