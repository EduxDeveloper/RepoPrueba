/**
 * RUTAS DE MODELOS DE EQUIPOS (MODELS)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  createModel,
  getAllModels,
  getModelById,
  updateModel,
  deleteModel,
} = require('../controller/modelController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Rutas Públicas (Lectura)
router.get('/', getAllModels);
router.get('/:id', getModelById);

// Rutas Privadas Protegidas (Escritura/Modificación)
router.post('/', protect, authorizeRoles('admin'), upload.single('image'), createModel);
router.put('/:id', protect, authorizeRoles('admin'), upload.single('image'), updateModel);
router.delete('/:id', protect, authorizeRoles('admin'), deleteModel);

module.exports = router;
