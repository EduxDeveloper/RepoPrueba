/**
 * PÁGINA DE CONTACTO - PÚBLICA (CONTACT.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

export const Contact = () => {
  // Inicialización de react-hook-form con validaciones obligatorias
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  });

  // Al enviar el formulario
  const onSubmit = async (data) => {
    try {
      // Simular latencia de red para profesionalismo
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log('Mensaje de contacto enviado:', data);
      
      toast.success('🎉 ¡Mensaje enviado con éxito! Un asesor técnico se comunicará con usted a la brevedad.');
      reset(); // Limpiar el formulario
    } catch (error) {
      toast.error('❌ Error al enviar el mensaje. Inténtelo más tarde.');
    }
  };

  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Cabecera Principal */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-blue/10 text-sertena-blue border border-sertena-blue/20 mb-4">
            Atención al Cliente
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-sertena-blue sm:text-4xl uppercase">
            Hablemos de su <span className="text-sertena-green">Proyecto</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            ¿Tiene alguna consulta técnica, requiere un presupuesto detallado para su planta o una visita de diagnóstico? Escríbanos y le responderemos en menos de 24 horas.
          </p>
        </div>

        {/* Layout split de dos columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mt-12 max-w-5xl mx-auto">
          
          {/* Tarjeta de Información de Contacto (1/3) */}
          <div className="col-span-1 bg-sertena-blue text-white rounded-3xl p-8 shadow-xl border border-sertena-blue-navy relative overflow-hidden">
            {/* Adorno */}
            <div className="absolute bottom-0 right-0 -mb-12 -mr-12 w-48 h-48 rounded-full bg-sertena-green/10 blur-2xl"></div>

            <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-6">Información</h3>
            
            <div className="space-y-6 text-sm">
              {/* Teléfono */}
              <div className="flex gap-4">
                <PhoneIcon className="h-6 w-6 text-sertena-green shrink-0" />
                <div>
                  <p className="font-bold text-slate-200 uppercase text-xs">Teléfono Operaciones</p>
                  <p className="mt-1 text-white font-semibold">+503 2776-4300</p>
                </div>
              </div>

              {/* Correo */}
              <div className="flex gap-4">
                <EnvelopeIcon className="h-6 w-6 text-sertena-green shrink-0" />
                <div>
                  <p className="font-bold text-slate-200 uppercase text-xs">Correo Electrónico</p>
                  <p className="mt-1 text-white font-semibold">soporte@sertena.com</p>
                </div>
              </div>

              {/* Dirección */}
              <div className="flex gap-4">
                <MapPinIcon className="h-6 w-6 text-sertena-green shrink-0" />
                <div>
                  <p className="font-bold text-slate-200 uppercase text-xs">Oficinas Centrales</p>
                  <p className="mt-1 text-slate-300 leading-relaxed">
                    Complejo Industrial Miramonte, Calle Los Almendros, Local 4, San Salvador, El Salvador.
                  </p>
                </div>
              </div>

              {/* Horarios */}
              <div className="flex gap-4">
                <ClockIcon className="h-6 w-6 text-sertena-green shrink-0" />
                <div>
                  <p className="font-bold text-slate-200 uppercase text-xs">Horario de Oficina</p>
                  <p className="mt-1 text-slate-300">
                    Lunes a Viernes: 8:00 AM - 5:00 PM <br />
                    Sábado: 8:00 AM - 12:00 PM <br />
                    <strong>(Emergencias 24/7 en planta)</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de Contacto en React Hook Form (2/3) */}
          <div className="col-span-1 lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-slate-200">
            <h3 className="text-xl font-bold uppercase tracking-tight text-sertena-blue mb-6">Enviar Mensaje</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Grid 2 columnas para Nombre y Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Campo Nombre Completo */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-sertena-blue focus:ring-blue-100'
                    }`}
                    placeholder="Ej. Ing. Carlos Mendoza"
                    {...register('fullName', {
                      required: 'El nombre completo es obligatorio',
                      minLength: { value: 3, message: 'El nombre debe tener al menos 3 caracteres' },
                    })}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Campo Correo Electrónico */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-sertena-blue focus:ring-blue-100'
                    }`}
                    placeholder="carlos.mendoza@empresa.com"
                    {...register('email', {
                      required: 'El correo electrónico es obligatorio',
                      pattern: {
                        value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                        message: 'Por favor, proporcione un correo válido',
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Grid 2 columnas para Teléfono y Empresa */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Campo Teléfono */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="text"
                    id="phone"
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-sertena-blue focus:ring-blue-100'
                    }`}
                    placeholder="Ej. +503 7788-9900"
                    {...register('phone', {
                      required: 'El teléfono es obligatorio',
                    })}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.phone.message}</p>
                  )}
                </div>

                {/* Campo Empresa (Opcional) */}
                <div>
                  <label htmlFor="company" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Empresa / Institución
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-sertena-blue focus:ring-2 focus:ring-blue-100 transition-all"
                    placeholder="Ej. Lacteos El Rosal S.A."
                    {...register('company')}
                  />
                </div>
              </div>

              {/* Campo Mensaje */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Detalles del Requerimiento *
                </label>
                <textarea
                  id="message"
                  rows="4"
                  className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-sertena-blue focus:ring-blue-100'
                  }`}
                  placeholder="Detalle aquí las especificaciones técnicas o problemas en su motor, calderas, aire acondicionado, etc."
                  {...register('message', {
                    required: 'Los detalles de su requerimiento son obligatorios',
                    minLength: { value: 10, message: 'Por favor, brinde un poco más de información (mínimo 10 caracteres)' },
                  })}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Botón de Enviar */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-sertena-blue py-4 text-sm font-bold text-white shadow-md hover:bg-sertena-blue-navy transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Procesando envío...
                  </>
                ) : (
                  'Enviar Requerimiento Técnico'
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
