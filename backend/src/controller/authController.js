/**
 * CONTROLADOR DE AUTENTICACIÓN
 * Clientes SERTENA - Backend
 */

const User = require('../models/User');
const sendToken = require('../utils/jwtToken');
const sendEmail = require('../utils/emailService');
const crypto = require('crypto');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Registrar un nuevo usuario administrador
 * @route   POST /api/auth/register
 * @access  Público
 */
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validar campos requeridos
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, complete todos los campos requeridos (nombre, correo y contraseña)',
      });
    }

    // Verificar si el correo ya está registrado
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Este correo electrónico ya está registrado',
      });
    }

    // Manejar subida de imagen de avatar (si existe)
    let imageUrl = undefined;
    let imagePublicId = undefined;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_usuarios');
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    // Crear el usuario
    const user = await User.create({
      name,
      email,
      password,
      image: imageUrl,
      imagePublicId: imagePublicId,
    });

    sendToken(user, 201, res, 'Usuario administrador registrado con éxito');
  } catch (error) {
    console.error('Error en registro de usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al registrar usuario',
      error: error.message,
    });
  }
};

/**
 * @desc    Iniciar sesión de usuario
 * @route   POST /api/auth/login
 * @access  Público
 */
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, proporcione el correo y la contraseña',
      });
    }

    // Buscar el usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas (correo o contraseña incorrectos)',
      });
    }

    // Validar contraseña
    const isPasswordMatched = await user.matchPassword(password);
    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas (correo o contraseña incorrectos)',
      });
    }

    sendToken(user, 200, res, 'Inicio de sesión correcto');
  } catch (error) {
    console.error('Error en login de usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al iniciar sesión',
      error: error.message,
    });
  }
};

/**
 * @desc    Cerrar sesión de usuario (limpiar cookie)
 * @route   POST /api/auth/logout
 * @access  Privado (Protegido)
 */
exports.logoutUser = async (req, res) => {
  try {
    res.cookie('token', null, {
      expires: new Date(Date.now()),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    });

    res.status(200).json({
      success: true,
      message: 'Sesión cerrada correctamente',
    });
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al cerrar sesión',
    });
  }
};

/**
 * @desc    Solicitar recuperación de contraseña (envía token por correo)
 * @route   POST /api/auth/forgot-password
 * @access  Público
 */
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, proporcione un correo electrónico válido',
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      // Por seguridad, no revelamos directamente que el correo no existe en una pantalla real,
      // pero en este contexto industrial daremos un mensaje amigable o de control.
      return res.status(404).json({
        success: false,
        message: 'No existe ningún usuario registrado con este correo electrónico',
      });
    }

    // Generar Token de Recuperación
    const resetToken = crypto.randomBytes(20).toString('hex');

    // Hashear y guardar en la DB con expiración de 30 minutos
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 30 * 60 * 1000; // 30 minutos

    await user.save({ validateBeforeSave: false });

    // URL de Reset en el Frontend
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    // Cuerpo del Correo
    const htmlMessage = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #0F4C81; text-align: center;">Clientes SERTENA</h2>
        <h3 style="color: #1E3A8A;">Recuperación de Contraseña</h3>
        <p>Ha solicitado restablecer la contraseña de su cuenta administrativa en Clientes SERTENA.</p>
        <p>Por favor, haga clic en el botón de abajo para restablecer su contraseña. Este enlace es válido por los próximos <strong>30 minutos</strong>.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background-color: #10B981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Restablecer Contraseña</a>
        </div>
        <p>Si usted no realizó esta solicitud, puede ignorar este correo de forma segura; su contraseña seguirá siendo la misma.</p>
        <hr style="border: 0; border-top: 1px solid #edf2f7; margin: 20px 0;" />
        <p style="font-size: 12px; color: #718096; text-align: center;">Servicios Técnicos Nacionales - SERTENA © 2026</p>
      </div>
    `;

    try {
      await sendEmail({
        email: user.email,
        subject: 'Recuperación de Contraseña - Clientes SERTENA',
        html: htmlMessage,
      });

      res.status(200).json({
        success: true,
        message: `Correo enviado exitosamente a ${user.email} con las instrucciones.`,
      });
    } catch (err) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save({ validateBeforeSave: false });

      console.error('Error al enviar correo:', err);
      return res.status(500).json({
        success: false,
        message: 'No se pudo enviar el correo de recuperación. Configure correctamente sus credenciales SMTP.',
      });
    }
  } catch (error) {
    console.error('Error en forgotPassword:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno al procesar recuperación de contraseña',
    });
  }
};

/**
 * @desc    Restablecer contraseña usando el token
 * @route   PUT /api/auth/reset-password/:token
 * @access  Público
 */
exports.resetPassword = async (req, res) => {
  try {
    // Obtener token hasheado
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    // Buscar usuario por token y que no haya expirado
    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'El token de recuperación no es válido o ha expirado',
      });
    }

    const { password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar una contraseña de mínimo 6 caracteres',
      });
    }

    // Asignar nueva contraseña (el hook pre-save de mongoose la encriptará)
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    sendToken(user, 200, res, 'Contraseña actualizada correctamente. Ha iniciado sesión.');
  } catch (error) {
    console.error('Error en resetPassword:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno al restablecer la contraseña',
    });
  }
};

/**
 * @desc    Obtener perfil de usuario logueado
 * @route   GET /api/auth/me
 * @access  Privado (Protegido)
 */
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener perfil',
    });
  }
};

/**
 * @desc    Actualizar perfil de usuario
 * @route   PUT /api/auth/update-profile
 * @access  Privado (Protegido)
 */
exports.updateUserProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    // Actualizar nombre y email
    if (name) user.name = name;
    if (email) {
      // Verificar que el correo no esté ocupado por otro usuario
      const existingUser = await User.findOne({ email });
      if (existingUser && existingUser._id.toString() !== user._id.toString()) {
        return res.status(400).json({
          success: false,
          message: 'Este correo electrónico ya está en uso por otro usuario',
        });
      }
      user.email = email;
    }

    // Actualizar contraseña si se proporciona
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'La nueva contraseña debe tener mínimo 6 caracteres',
        });
      }
      user.password = password;
    }

    // Si se envía una nueva imagen, subirla a Cloudinary y eliminar la anterior
    if (req.file) {
      if (user.imagePublicId) {
        await deleteFromCloudinary(user.imagePublicId);
      }
      const uploadResult = await uploadToCloudinary(req.file.buffer, 'sertena_usuarios');
      user.image = uploadResult.secure_url;
      user.imagePublicId = uploadResult.public_id;
    }

    await user.save();

    sendToken(user, 200, res, 'Perfil actualizado correctamente');
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar perfil',
    });
  }
};
