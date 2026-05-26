/**
 * RUTAS DE MARCAS (BRANDS)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  createBrand,
  getAllBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
} = require('../controller/brandController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Rutas Públicas (Lectura)
router.get('/', getAllBrands);
router.get('/:id', getBrandById);

// Rutas Privadas Protegidas (Escritura/Modificación)
router.post('/', protect, authorizeRoles('admin'), upload.single('logo'), createBrand);
router.put('/:id', protect, authorizeRoles('admin'), upload.single('logo'), updateBrand);
router.delete('/:id', protect, authorizeRoles('admin'), deleteBrand);

module.exports = router;
