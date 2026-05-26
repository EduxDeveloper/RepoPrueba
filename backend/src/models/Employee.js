/**
 * MODELO DE EMPLEADO / EMPLOYEES (MONGOOSE)
 * Clientes SERTENA - Backend
 */

const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'El nombre del empleado es obligatorio'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'El apellido del empleado es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El correo electrónico es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Por favor, proporcione un correo electrónico válido',
      ],
    },
    phone: {
      type: String,
      trim: true,
      required: [true, 'El teléfono de contacto es obligatorio'],
    },
    specialty: {
      type: String,
      required: [true, 'La especialidad técnica es obligatoria'],
      trim: true,
    },
    avatar: {
      type: String,
      required: [true, 'La foto de perfil del empleado es obligatoria'],
    },
    avatarPublicId: {
      type: String,
      required: [true, 'El public_id de la imagen en Cloudinary es obligatorio'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'on_leave'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

// Campo virtual para nombre completo
EmployeeSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

module.exports = mongoose.model('Employee', EmployeeSchema);
