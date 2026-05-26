/**
 * RUTAS DE CATEGORÍAS (CATEGORIES)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require('../controller/categoryController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Rutas Públicas (Lectura)
router.get('/', getAllCategories);
router.get('/:id', getCategoryById);

// Rutas Privadas Protegidas (Escritura/Modificación)
router.post('/', protect, authorizeRoles('admin'), upload.single('image'), createCategory);
router.put('/:id', protect, authorizeRoles('admin'), upload.single('image'), updateCategory);
router.delete('/:id', protect, authorizeRoles('admin'), deleteCategory);

module.exports = router;
