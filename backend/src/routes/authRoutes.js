/**
 * RUTAS DE AUTENTICACIÓN
 * Clientes SERTENA - Backend
 */

const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  getUserProfile,
  updateUserProfile,
} = require('../controller/authController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

// Rutas Públicas
router.post('/register', upload.single('image'), registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);

// Rutas Privadas Protegidas
router.post('/logout', protect, logoutUser);
router.get('/me', protect, getUserProfile);
router.put('/update-profile', protect, upload.single('image'), updateUserProfile);

module.exports = router;
