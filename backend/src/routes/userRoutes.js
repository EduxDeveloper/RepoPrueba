/**
 * RUTAS DE USUARIOS / ADMINISTRADORES (USERS CRUD)
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controller/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Todas las rutas de administración de usuarios son estrictamente PRIVADAS y requieren rol ADMIN
router.use(protect);
router.use(authorizeRoles('admin'));

router.route('/')
  .post(upload.single('image'), createUser)
  .get(getAllUsers);

router.route('/:id')
  .get(getUserById)
  .put(upload.single('image'), updateUser)
  .delete(deleteUser);

module.exports = router;
