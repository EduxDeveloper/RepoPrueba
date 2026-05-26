/**
 * PÁGINA DE REGISTRO ADMINISTRATIVO (REGISTER.JSX)
 * Clientes SERTENA - Frontend
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { EnvelopeIcon, KeyIcon, UserIcon, PhotoIcon } from '@heroicons/react/24/outline';

export const Register = () => {
  const { register: registerSession } = useAuth();
  const navigate = useNavigate();
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);

  // Configuración de react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  // Manejar el cambio en la selección del archivo avatar
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    // Generar FormData para soportar la subida del avatar
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('password', data.password);
    if (avatarFile) {
      formData.append('image', avatarFile);
    }

    const result = await registerSession(formData);
    if (result.success) {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Cabecera del formulario */}
      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
          Registro Administrativo
        </h2>
        <p className="mt-2 text-xs text-slate-400">
          Cree una cuenta para coordinar los CRUDs y recursos de SERTENA.
        </p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Vista previa y carga de Avatar */}
        <div className="flex flex-col items-center gap-3 py-2 border-b border-slate-800">
          <div className="relative">
            <img
              src={avatarPreview || 'https://res.cloudinary.com/dyd82jkzp/image/upload/v1672322312/default-avatar_k8q1an.png'}
              alt="Preview"
              className="h-16 w-16 rounded-full border-2 border-sertena-green object-cover"
            />
            <label
              htmlFor="avatar-file"
              className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-sertena-blue text-white flex items-center justify-center cursor-pointer border border-slate-900 shadow hover:bg-sertena-green hover:text-slate-950 transition-colors"
            >
              <PhotoIcon className="h-3 w-3" />
            </label>
          </div>
          <input
            type="file"
            id="avatar-file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
          <span className="text-[10px] text-slate-400">Logotipo o avatar personal (opcional)</span>
        </div>

        {/* Campo Nombre Completo */}
        <div>
          <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Nombre Completo
          </label>
          <div className="relative rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <UserIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <input
              type="text"
              id="name"
              className={`block w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all ${
                errors.name
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-slate-800 focus:border-sertena-green focus:ring-sertena-green/30'
              }`}
              placeholder="Ej. Ing. Eduardo Ramos"
              {...register('name', {
                required: 'El nombre completo es obligatorio',
                minLength: { value: 3, message: 'El nombre debe tener al menos 3 caracteres' },
              })}
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-xs font-semibold text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Campo Correo */}
        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Correo Electrónico
          </label>
          <div className="relative rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <EnvelopeIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <input
              type="email"
              id="email"
              className={`block w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all ${
                errors.email
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-slate-800 focus:border-sertena-green focus:ring-sertena-green/30'
              }`}
              placeholder="eduardo.ramos@sertena.com"
              {...register('email', {
                required: 'El correo electrónico es obligatorio',
                pattern: {
                  value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                  message: 'Ingrese un correo electrónico válido',
                },
              })}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs font-semibold text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Campo Contraseña */}
        <div>
          <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Contraseña
          </label>
          <div className="relative rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <KeyIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <input
              type="password"
              id="password"
              className={`block w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all ${
                errors.password
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-slate-800 focus:border-sertena-green focus:ring-sertena-green/30'
              }`}
              placeholder="Mínimo 6 caracteres"
              {...register('password', {
                required: 'La contraseña es obligatoria',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener al menos 6 caracteres',
                },
              })}
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-xs font-semibold text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-sertena-blue py-3.5 text-sm font-bold text-white shadow hover:bg-sertena-blue-navy transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              Creando registro...
            </>
          ) : (
            'Registrar y Acceder'
          )}
        </button>

      </form>

      {/* Enlace para Login */}
      <div className="text-center pt-2 border-t border-slate-800">
        <p className="text-xs text-slate-400">
          ¿Ya tiene una cuenta?{' '}
          <Link
            to="/admin/login"
            className="font-bold text-sertena-green hover:text-sertena-green-light hover:underline"
          >
            Iniciar sesión aquí
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Register;
