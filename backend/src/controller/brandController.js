/**
 * CONTROLADOR DE MARCAS (BRANDS)
 * Clientes SERTENA - Backend
 */

const Brand = require('../models/Brand');
const { uploadToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

/**
 * @desc    Crear una nueva marca
 * @route   POST /api/brands
 * @access  Privado (Admin)
 */
exports.createBrand = async (req, res) => {
  try {
    const { name, description, website } = req.body;

    // Validación de campos
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la marca es obligatorio',
      });
    }

    // Verificar si la marca ya existe
    const brandExists = await Brand.findOne({ name });
    if (brandExists) {
      return res.status(400).json({
        success: false,
        message: `Ya existe una marca registrada con el nombre: ${name}`,
      });
    }

    // Validar que se haya subido un logo
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'El logotipo de la marca es requerido',
      });
    }

    // Subir imagen a Cloudinary
    const result = await uploadToCloudinary(req.file.buffer, 'sertena_marcas');

    const brand = await Brand.create({
      name,
      description,
      website,
      logo: result.secure_url,
      logoPublicId: result.public_id,
    });

    res.status(201).json({
      success: true,
      message: 'Marca creada exitosamente',
      brand,
    });
  } catch (error) {
    console.error('Error al crear marca:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al crear la marca',
      error: error.message,
    });
  }
};

/**
 * @desc    Obtener todas las marcas (con búsqueda opcional)
 * @route   GET /api/brands
 * @access  Público
 */
exports.getAllBrands = async (req, res) => {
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

    const brands = await Brand.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: brands.length,
      brands,
    });
  } catch (error) {
    console.error('Error al obtener marcas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener las marcas',
    });
  }
};

/**
 * @desc    Obtener detalles de una marca por ID
 * @route   GET /api/brands/:id
 * @access  Público
 */
exports.getBrandById = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Marca no encontrada',
      });
    }

    res.status(200).json({
      success: true,
      brand,
    });
  } catch (error) {
    console.error('Error al obtener marca:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'ID de marca no válido',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al obtener la marca',
    });
  }
};

/**
 * @desc    Actualizar marca por ID
 * @route   PUT /api/brands/:id
 * @access  Privado (Admin)
 */
exports.updateBrand = async (req, res) => {
  try {
    const { name, description, website, active } = req.body;

    let brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Marca no encontrada',
      });
    }

    // Si cambia el nombre, verificar duplicados
    if (name && name !== brand.name) {
      const nameExists = await Brand.findOne({ name });
      if (nameExists) {
        return res.status(400).json({
          success: false,
          message: `El nombre '${name}' ya está en uso por otra marca`,
        });
      }
      brand.name = name;
    }

    if (description !== undefined) brand.description = description;
    if (website !== undefined) brand.website = website;
    if (active !== undefined) brand.active = active === 'true' || active === true;

    // Si se subió un nuevo logotipo, reemplazar el anterior en Cloudinary
    if (req.file) {
      if (brand.logoPublicId) {
        await deleteFromCloudinary(brand.logoPublicId);
      }
      const result = await uploadToCloudinary(req.file.buffer, 'sertena_marcas');
      brand.logo = result.secure_url;
      brand.logoPublicId = result.public_id;
    }

    await brand.save();

    res.status(200).json({
      success: true,
      message: 'Marca actualizada exitosamente',
      brand,
    });
  } catch (error) {
    console.error('Error al actualizar marca:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al actualizar la marca',
    });
  }
};

/**
 * @desc    Eliminar una marca por ID
 * @route   DELETE /api/brands/:id
 * @access  Privado (Admin)
 */
exports.deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Marca no encontrada',
      });
    }

    // 1. Eliminar logotipo de Cloudinary para no dejar basura digital
    if (brand.logoPublicId) {
      await deleteFromCloudinary(brand.logoPublicId);
    }

    // 2. Eliminar de la base de datos
    await brand.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Marca y su logotipo asociados eliminados correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar marca:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno en el servidor al eliminar la marca',
    });
  }
};
