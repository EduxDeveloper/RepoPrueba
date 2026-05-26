/**
 * CONTROLADOR DE CATEGORÍAS (CATEGORIES)
 * Clientes SERTENA - Backend
 */

const Category = require('../models/Category');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Crear una nueva categoría
 * @route   POST /api/categories
 * @access  Privado (Admin)
 */
exports.createCategory = async (req, res) => {
  try {
    const { name, description, icon } = req.body;

    // Validación de campos obligatorios
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la categoría es obligatorio',
      });
    }

    // Verificar si la categoría ya existe
    const categoryExists = await Category.findOne({ name });
    if (categoryExists) {
      return res.status(400).json({
        success: false,
        message: `Ya existe una categoría registrada con el nombre: ${name}`,
      });
    }

    // Validar que se haya subido una imagen
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'La imagen de la categoría es requerida',
      });
    }

    // Subir imagen a Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, 'sertena_categorias');

    const category = await Category.create({
      name,
      description,
      icon: icon || 'WrenchIcon',
      image: result.secure_url,
      imagePublicId: result.public_id,
    });

    res.status(201).json({
      success: true,
      message: 'Categoría creada exitosamente',
      category,
    });
  } catch (error) {
    console.error('Error al crear categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al crear la categoría',
      error: error.message,
    });
  }
};

/**
 * @desc    Obtener todas las categorías (con búsqueda opcional)
 * @route   GET /api/categories
 * @access  Público
 */
exports.getAllCategories = async (req, res) => {
  try {
    const { search, active } = req.query;
    let query = {};

    // Búsqueda por término
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Filtrar por estado activo/inactivo
    if (active) {
      query.active = active === 'true';
    }

    const categories = await Category.find(query).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener las categorías',
    });
  }
};

/**
 * @desc    Obtener detalles de una categoría por ID
 * @route   GET /api/categories/:id
 * @access  Público
 */
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada',
      });
    }

    res.status(200).json({
      success: true,
      category,
    });
  } catch (error) {
    console.error('Error al obtener categoría:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de categoría no válido',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener la categoría',
    });
  }
};

/**
 * @desc    Actualizar categoría por ID
 * @route   PUT /api/categories/:id
 * @access  Privado (Admin)
 */
exports.updateCategory = async (req, res) => {
  try {
    const { name, description, icon, active } = req.body;

    let category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada',
      });
    }

    // Si cambia el nombre, verificar duplicados
    if (name && name !== category.name) {
      const nameExists = await Category.findOne({ name });
      if (nameExists) {
        return res.status(400).json({
          success: false,
          message: `El nombre '${name}' ya está en uso por otra categoría`,
        });
      }
      category.name = name;
    }

    if (description !== undefined) category.description = description;
    if (icon !== undefined) category.icon = icon;
    if (active !== undefined) category.active = active === 'true' || active === true;

    // Si se subió una nueva imagen, reemplazar en Cloudinary
    if (req.file) {
      if (category.imagePublicId) {
        await deleteFromCloudinary(category.imagePublicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_categorias');
      category.image = result.secure_url;
      category.imagePublicId = result.public_id;
    }

    await category.save();

    res.status(200).json({
      success: true,
      message: 'Categoría actualizada exitosamente',
      category,
    });
  } catch (error) {
    console.error('Error al actualizar categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar la categoría',
    });
  }
};

/**
 * @desc    Eliminar una categoría por ID
 * @route   DELETE /api/categories/:id
 * @access  Privado (Admin)
 */
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada',
      });
    }

    // 1. Eliminar imagen de Cloudinary
    if (category.imagePublicId) {
      await deleteFromCloudinary(category.imagePublicId);
    }

    // 2. Eliminar de la base de datos
    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Categoría y su imagen asociada eliminadas correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al eliminar la categoría',
    });
  }
};
