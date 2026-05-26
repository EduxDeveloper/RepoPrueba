/**
 * PÁGINA DE INICIAR SESIÓN (LOGIN.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { EnvelopeIcon, KeyIcon } from '@heroicons/react/24/outline';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Configuración de react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password);
    if (result.success) {
      // Redirigir al dashboard administrativo
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Cabecera del formulario */}
      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
          Iniciar Sesión
        </h2>
        <p className="mt-2 text-xs text-slate-400">
          Ingrese sus credenciales autorizadas de SERTENA para acceder al panel.
        </p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        
        {/* Campo Correo */}
        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Correo Electrónico
          </label>
          <div className="relative rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <EnvelopeIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <input
              type="email"
              id="email"
              className={`block w-full rounded-xl border bg-slate-950/50 py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all ${
                errors.email
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-slate-800 focus:border-sertena-green focus:ring-sertena-green/30'
              }`}
              placeholder="admin@sertena.com"
              {...register('email', {
                required: 'El correo electrónico es obligatorio',
                pattern: {
                  value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                  message: 'Por favor, ingrese un correo válido',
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
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Contraseña
            </label>
            <Link
              to="/admin/forgot-password"
              className="text-xs font-semibold text-sertena-green hover:text-sertena-green-light hover:underline"
            >
              ¿Olvidó su contraseña?
            </Link>
          </div>
          <div className="relative rounded-xl shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <KeyIcon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <input
              type="password"
              id="password"
              className={`block w-full rounded-xl border bg-slate-950/50 py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all ${
                errors.password
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-slate-800 focus:border-sertena-green focus:ring-sertena-green/30'
              }`}
              placeholder="••••••••"
              {...register('password', {
                required: 'La contraseña es obligatoria',
                minLength: {
                  value: 6,
                  message: 'La contraseña debe tener mínimo 6 caracteres',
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
          className="w-full rounded-xl bg-sertena-blue py-3.5 text-sm font-bold text-white shadow-md hover:bg-sertena-blue-navy transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              Verificando canal...
            </>
          ) : (
            'Ingresar al Panel'
          )}
        </button>

      </form>

      {/* Enlace para Registro */}
      <div className="text-center pt-2">
        <p className="text-xs text-slate-400">
          ¿No tiene una cuenta corporativa?{' '}
          <Link
            to="/admin/register"
            className="font-bold text-sertena-green hover:text-sertena-green-light hover:underline"
          >
            Registrarse aquí
          </Link>
        </p>
      </div>

    </div>
  );
};

export default Login;
