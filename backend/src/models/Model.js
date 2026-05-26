/**
 * MODELO DE MODELO / MODELS (MONGOOSE)
 * Clientes SERTENA - Backend
 */

const mongoose = require('mongoose');

const ModelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre del modelo de equipo es obligatorio'],
      trim: true,
    },
    code: {
      type: String,
      required: [true, 'El código técnico del modelo es obligatorio'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Brand',
      required: [true, 'La marca del modelo es obligatoria'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'La categoría del modelo es obligatoria'],
    },
    specifications: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      required: [true, 'La imagen de referencia del modelo es obligatoria'],
    },
    imagePublicId: {
      type: String,
      required: [true, 'El public_id de la imagen en Cloudinary es obligatorio'],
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

module.exports = mongoose.model('Model', ModelSchema);
