/**
 * CONTROLADOR DE EMPLEADOS (EMPLOYEES)
 * Clientes SERTENA - Backend
 */

const Employee = require('../models/Employee');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Crear un nuevo empleado/técnico
 * @route   POST /api/employees
 * @access  Privado (Admin)
 */
exports.createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialty, status } = req.body;

    // Validación de campos requeridos
    if (!firstName || !lastName || !email || !phone || !specialty) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, complete todos los campos obligatorios del empleado',
      });
    }

    // Verificar si el correo ya está registrado en empleados
    const emailExists = await Employee.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: `El correo electrónico ${email} ya está registrado para otro empleado`,
      });
    }

    // Validar foto de perfil del empleado
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'La foto de perfil del empleado es requerida',
      });
    }

    // Subir avatar a Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, 'sertena_empleados');

    const employee = await Employee.create({
      firstName,
      lastName,
      email,
      phone,
      specialty,
      status: status || 'active',
      avatar: result.secure_url,
      avatarPublicId: result.public_id,
    });

    res.status(201).json({
      success: true,
      message: 'Empleado registrado exitosamente en el sistema',
      employee,
    });
  } catch (error) {
    console.error('Error al registrar empleado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al registrar el empleado',
      error: error.message,
    });
  }
};

/**
 * @desc    Obtener todos los empleados (con búsqueda opcional multi-campo)
 * @route   GET /api/employees
 * @access  Público
 */
exports.getAllEmployees = async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    // Búsqueda por término (nombre, apellido, especialidad o correo)
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { specialty: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Filtrar por estado del empleado
    if (status) {
      query.status = status;
    }

    const employees = await Employee.find(query).sort({ firstName: 1, lastName: 1 });

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error) {
    console.error('Error al obtener empleados:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener la lista de empleados',
    });
  }
};

/**
 * @desc    Obtener detalles de un empleado por ID
 * @route   GET /api/employees/:id
 * @access  Público
 */
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      employee,
    });
  } catch (error) {
    console.error('Error al obtener empleado:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de empleado no válido',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener el empleado',
    });
  }
};

/**
 * @desc    Actualizar empleado por ID
 * @route   PUT /api/employees/:id
 * @access  Privado (Admin)
 */
exports.updateEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, specialty, status } = req.body;

    let employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    // Si cambia el correo, validar duplicación
    if (email && email !== employee.email) {
      const emailExists = await Employee.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: `El correo electrónico ${email} ya está registrado para otro empleado`,
        });
      }
      employee.email = email;
    }

    if (firstName) employee.firstName = firstName;
    if (lastName) employee.lastName = lastName;
    if (phone) employee.phone = phone;
    if (specialty) employee.specialty = specialty;
    if (status) employee.status = status;

    // Si se subió una nueva foto de perfil, reemplazar en Cloudinary
    if (req.file) {
      if (employee.avatarPublicId) {
        await deleteFromCloudinary(employee.avatarPublicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_empleados');
      employee.avatar = result.secure_url;
      employee.avatarPublicId = result.public_id;
    }

    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Datos del empleado actualizados exitosamente',
      employee,
    });
  } catch (error) {
    console.error('Error al actualizar empleado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar el empleado',
    });
  }
};

/**
 * @desc    Eliminar un empleado por ID
 * @route   DELETE /api/employees/:id
 * @access  Privado (Admin)
 */
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    // 1. Eliminar avatar de Cloudinary
    if (employee.avatarPublicId) {
      await deleteFromCloudinary(employee.avatarPublicId);
    }

    // 2. Eliminar de la base de datos
    await employee.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Empleado y sus recursos fotográficos eliminados correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar empleado:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al eliminar el empleado',
    });
  }
};
