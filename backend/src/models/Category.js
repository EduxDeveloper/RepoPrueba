/**
 * MODELO DE CATEGORÍA / CATEGORIES (MONGOOSE)
 * Clientes SERTENA - Backend
 */

const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre de la categoría es obligatorio'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      required: [true, 'La imagen de la categoría es obligatoria'],
    },
    imagePublicId: {
      type: String,
      required: [true, 'El public_id de la imagen en Cloudinary es obligatorio'],
    },
    icon: {
      type: String,
      default: 'WrenchIcon', // Icono por defecto en React Heroicons
      trim: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Category', CategorySchema);
