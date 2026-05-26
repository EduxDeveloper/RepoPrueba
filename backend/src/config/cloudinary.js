/**
 * CONFIGURACIÓN DE CLOUDINARY Y MULTER (IMÁGENES)
 * Clientes SERTENA - Backend
 */

const cloudinary = require('cloudinary').v2;
const multer = require('multer');

// Configurar Cloudinary con variables de entorno
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dyd82jkzp',
  api_key: process.env.CLOUDINARY_API_KEY || '123456789012345',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'abc123xyz_example_secret',
});

// Configuración de Multer (Almacenamiento en Memoria - NUNCA en Disco Local)
const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // Límite de 5MB por imagen
  },
  fileFilter: (req, file, cb) => {
    // Aceptar solo imágenes
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('El archivo cargado debe ser una imagen válida (JPG, PNG, WEBP, etc.)'), false);
    }
  },
});

/**
 * Sube un buffer de archivo directamente a Cloudinary mediante streams.
 * Garantiza que la imagen nunca se guarde de forma local en el servidor.
 * 
 * @param {Buffer} fileBuffer - El buffer de la imagen cargada por Multer
 * @param {string} folder - Carpeta destino en Cloudinary
 * @returns {Promise<object>} - Datos del archivo subido en Cloudinary (incluyendo secure_url y public_id)
 */
const uploadToCloudinary = (fileBuffer, folder = 'sertena_clientes') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
    // Enviar el buffer al stream de Cloudinary
    uploadStream.end(fileBuffer);
  });
};

/**
 * Elimina una imagen de Cloudinary a través de su public_id
 * 
 * @param {string} publicId - ID público de la imagen en Cloudinary
 * @returns {Promise<object>} - Resultado de la eliminación
 */
const deleteFromCloudinary = async (publicId) => {
  try {
    if (!publicId) return null;
    return await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Error al eliminar imagen de Cloudinary:', error);
    throw error;
  }
};

module.exports = {
  cloudinary,
  upload,
  uploadToCloudinary,
  deleteFromCloudinary,
};
