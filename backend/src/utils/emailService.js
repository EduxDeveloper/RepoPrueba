/**
 * SERVICIO DE ENVÍO DE CORREOS (NODEMAILER)
 * Clientes SERTENA - Backend
 */

const nodemailer = require('nodemailer');

/**
 * Envía un correo electrónico de forma asíncrona utilizando SMTP.
 * 
 * @param {object} options - Opciones del correo
 * @param {string} options.email - Correo del destinatario
 * @param {string} options.subject - Asunto del correo
 * @param {string} options.html - Contenido en formato HTML
 */
const sendEmail = async (options) => {
  // Crear el transportador SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.mailtrap.io', // Mailtrap es excelente para pruebas, o Gmail
    port: process.env.EMAIL_PORT || 2525,
    auth: {
      user: process.env.EMAIL_USER || '',
      pass: process.env.EMAIL_PASS || '',
    },
  });

  // Configuración del correo electrónico
  const mailOptions = {
    from: process.env.EMAIL_FROM || '"Soporte Clientes SERTENA" <soporte@sertena.com>',
    to: options.email,
    subject: options.subject,
    html: options.html,
  };

  // Enviar el correo
  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
