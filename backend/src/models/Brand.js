/**
 * MODELO DE MARCA / BRANDS (MONGOOSE)
 * Clientes SERTENA - Backend
 */

const mongoose = require('mongoose');

const BrandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre de la marca es obligatorio'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    logo: {
      type: String,
      required: [true, 'El logotipo de la marca es obligatorio'],
    },
    logoPublicId: {
      type: String,
      required: [true, 'El public_id de la imagen en Cloudinary es obligatorio'],
    },
    website: {
      type: String,
      trim: true,
      default: '',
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

module.exports = mongoose.model('Brand', BrandSchema);
