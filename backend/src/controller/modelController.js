/**
 * CONTROLADOR DE MODELOS DE EQUIPO (MODELS)
 * Clientes SERTENA - Backend
 */

const Model = require('../models/Model');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Crear un nuevo modelo de equipo
 * @route   POST /api/models
 * @access  Privado (Admin)
 */
exports.createModel = async (req, res) => {
  try {
    const { name, code, brand, category, specifications } = req.body;

    // Validación de campos requeridos
    if (!name || !code || !brand || !category) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, complete los campos obligatorios (nombre, código técnico, marca y categoría)',
      });
    }

    // Verificar si el código ya existe
    const codeExists = await Model.findOne({ code: code.toUpperCase() });
    if (codeExists) {
      return res.status(400).json({
        success: false,
        message: `Ya existe un modelo de equipo registrado con el código técnico: ${code.toUpperCase()}`,
      });
    }

    // Validar imagen
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'La imagen de referencia del modelo es requerida',
      });
    }

    // Subir imagen a Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, 'sertena_modelos');

    let model = await Model.create({
      name,
      code: code.toUpperCase(),
      brand,
      category,
      specifications,
      image: result.secure_url,
      imagePublicId: result.public_id,
    });

    // Cargar relaciones para devolver el objeto completo y poblado
    model = await model.populate(['brand', 'category']);

    res.status(201).json({
      success: true,
      message: 'Modelo de equipo registrado correctamente',
      model,
    });
  } catch (error) {
    console.error('Error al registrar modelo:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al registrar el modelo de equipo',
      error: error.message,
    });
  }
};

/**
 * @desc    Obtener todos los modelos de equipo (con relaciones y filtros)
 * @route   GET /api/models
 * @access  Público
 */
exports.getAllModels = async (req, res) => {
  try {
    const { search, brand, category, active } = req.query;
    let query = {};

    // Búsqueda por término (nombre o código técnico)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } },
      ];
    }

    // Filtrar por marca específica
    if (brand) {
      query.brand = brand;
    }

    // Filtrar por categoría específica
    if (category) {
      query.category = category;
    }

    // Filtrar por estado activo
    if (active) {
      query.active = active === 'true';
    }

    // Buscar con relaciones a Marcas y Categorías
    const models = await Model.find(query)
      .populate('brand')
      .populate('category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: models.length,
      models,
    });
  } catch (error) {
    console.error('Error al obtener modelos de equipo:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener los modelos de equipo',
    });
  }
};

/**
 * @desc    Obtener detalles de un modelo por ID
 * @route   GET /api/models/:id
 * @access  Público
 */
exports.getModelById = async (req, res) => {
  try {
    const model = await Model.findById(req.params.id)
      .populate('brand')
      .populate('category');

    if (!model) {
      return res.status(404).json({
        success: false,
        message: 'Modelo de equipo no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      model,
    });
  } catch (error) {
    console.error('Error al obtener modelo de equipo:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de modelo de equipo no válido',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener el modelo de equipo',
    });
  }
};

/**
 * @desc    Actualizar modelo de equipo por ID
 * @route   PUT /api/models/:id
 * @access  Privado (Admin)
 */
exports.updateModel = async (req, res) => {
  try {
    const { name, code, brand, category, specifications, active } = req.body;

    let model = await Model.findById(req.params.id);

    if (!model) {
      return res.status(404).json({
        success: false,
        message: 'Modelo de equipo no encontrado',
      });
    }

    // Si cambia el código, validar duplicidad
    if (code && code.toUpperCase() !== model.code) {
      const codeExists = await Model.findOne({ code: code.toUpperCase() });
      if (codeExists) {
        return res.status(400).json({
          success: false,
          message: `El código técnico '${code.toUpperCase()}' ya está en uso por otro modelo`,
        });
      }
      model.code = code.toUpperCase();
    }

    if (name) model.name = name;
    if (brand) model.brand = brand;
    if (category) model.category = category;
    if (specifications !== undefined) model.specifications = specifications;
    if (active !== undefined) model.active = active === 'true' || active === true;

    // Si se subió una nueva imagen, reemplazar en Cloudinary
    if (req.file) {
      if (model.imagePublicId) {
        await deleteFromCloudinary(model.imagePublicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_modelos');
      model.image = result.secure_url;
      model.imagePublicId = result.public_id;
    }

    await model.save();

    // Devolver objeto poblado
    const updatedModel = await Model.findById(model._id)
      .populate('brand')
      .populate('category');

    res.status(200).json({
      success: true,
      message: 'Modelo de equipo actualizado exitosamente',
      model: updatedModel,
    });
  } catch (error) {
    console.error('Error al actualizar modelo de equipo:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar el modelo de equipo',
    });
  }
};

/**
 * @desc    Eliminar un modelo de equipo por ID
 * @route   DELETE /api/models/:id
 * @access  Privado (Admin)
 */
exports.deleteModel = async (req, res) => {
  try {
    const model = await Model.findById(req.params.id);

    if (!model) {
      return res.status(404).json({
        success: false,
        message: 'Modelo de equipo no encontrado',
      });
    }

    // 1. Eliminar imagen de Cloudinary
    if (model.imagePublicId) {
      await deleteFromCloudinary(model.imagePublicId);
    }

    // 2. Eliminar de la base de datos
    await model.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Modelo de equipo y sus recursos gráficos eliminados correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar modelo de equipo:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al eliminar el modelo de equipo',
    });
  }
};
