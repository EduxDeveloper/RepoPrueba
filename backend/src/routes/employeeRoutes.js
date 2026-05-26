/**
 * RUTAS DE EMPLEADOS (EMPLOYEES)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controller/employeeController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Rutas Públicas (Lectura)
router.get('/', getAllEmployees);
router.get('/:id', getEmployeeById);

// Rutas Privadas Protegidas (Escritura/Modificación)
router.post('/', protect, authorizeRoles('admin'), upload.single('avatar'), createEmployee);
router.put('/:id', protect, authorizeRoles('admin'), upload.single('avatar'), updateEmployee);
router.delete('/:id', protect, authorizeRoles('admin'), deleteEmployee);

module.exports = router;
