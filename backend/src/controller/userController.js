/**
 * CONTROLADOR DE USUARIOS / ADMINISTRADORES (USERS CRUD)
 * Clientes SERTENA - Backend
 */

const User = require('../models/User');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Crear un nuevo usuario administrador desde el Dashboard
 * @route   POST /api/users
 * @access  Privado (Admin)
 */
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validación de campos
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, complete todos los campos requeridos (nombre, correo y contraseña)',
      });
    }

    // Verificar duplicado de email
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'Este correo electrónico ya está registrado en la plataforma',
      });
    }

    // Subida de imagen opcional a Cloudinary
    let imageUrl = undefined;
    let imagePublicId = undefined;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_usuarios');
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    const user = await User.create({
      name,
      email,
      password, // Mongoose schema has pre-save hook for encrypting it
      role: role || 'admin',
      image: imageUrl,
      imagePublicId,
    });

    // Ocultar contraseña al retornar
    const returnedUser = await User.findById(user._id).select('-password');

    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      user: returnedUser,
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al crear el usuario',
      error: error.message,
    });
  }
};

/**
 * @desc    Obtener lista de todos los usuarios
 * @route   GET /api/users
 * @access  Privado (Admin)
 */
exports.getAllUsers = async (req, res) => {
  try {
    const { search, role } = req.query;
    let query = {};

    // Búsqueda por término (nombre o correo)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Filtrar por rol
    if (role) {
      query.role = role;
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener los usuarios',
    });
  }
};

/**
 * @desc    Obtener detalles de un usuario por ID
 * @route   GET /api/users/:id
 * @access  Privado (Admin)
 */
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de usuario no válido',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener el usuario',
    });
  }
};

/**
 * @desc    Actualizar un usuario por ID
 * @route   PUT /api/users/:id
 * @access  Privado (Admin)
 */
exports.updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    let user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    // Si cambia el correo, validar duplicación
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'Este correo electrónico ya está registrado para otro usuario',
        });
      }
      user.email = email;
    }

    if (name) user.name = name;
    if (role) user.role = role;

    // Si se proporciona nueva contraseña
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'La nueva contraseña debe tener al menos 6 caracteres',
        });
      }
      user.password = password; // Mongoose will automatically hash it on pre-save
    }

    // Reemplazar imagen de avatar si se proporciona
    if (req.file) {
      if (user.imagePublicId) {
        await deleteFromCloudinary(user.imagePublicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_usuarios');
      user.image = result.secure_url;
      user.imagePublicId = result.public_id;
    }

    await user.save();

    const returnedUser = await User.findById(user._id).select('-password');

    res.status(200).json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      user: returnedUser,
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar el usuario',
    });
  }
};

/**
 * @desc    Eliminar un usuario por ID (con salvaguardas)
 * @route   DELETE /api/users/:id
 * @access  Privado (Admin)
 */
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    // Salvaguarda 1: Evitar que el administrador se elimine a sí mismo
    if (req.user && req.user.id.toString() === user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'No puedes eliminar tu propia cuenta de administrador activa',
      });
    }

    // Salvaguarda 2: Evitar que se eliminen todos los administradores
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (user.role === 'admin' && adminCount <= 1) {
      return res.status(400).json({
        success: false,
        message: 'No se puede eliminar este usuario. Debe quedar al menos un administrador en el sistema.',
      });
    }

    // 1. Eliminar avatar de Cloudinary (si no es el default avatar)
    if (user.imagePublicId) {
      await deleteFromCloudinary(user.imagePublicId);
    }

    // 2. Eliminar de la base de datos
    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Usuario y sus recursos fotográficos eliminados correctamente del sistema',
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al eliminar el usuario',
    });
  }
};
