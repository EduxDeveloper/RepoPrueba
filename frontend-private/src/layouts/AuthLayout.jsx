/**
 * LAYOUT PÁGINAS DE ACCESO / AUTENTICACIÓN (AUTHLAYOUT.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { WrenchScrewdriverIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      
      {/* Columna Izquierda: Gráfico/Branding Industrial (Oculto en pantallas pequeñas) */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-slate-900 to-sertena-blue-dark overflow-hidden border-r border-slate-800">
        
        {/* Adorno de fondo futurista */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full bg-sertena-green/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 rounded-full bg-sertena-blue/10 blur-3xl"></div>

        {/* Header Branding */}
        <Link to="/" className="flex items-center gap-2 relative z-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sertena-green text-slate-950 shadow-md">
            <WrenchScrewdriverIcon className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-widest text-white">SERTENA</span>
            <span className="text-[10px] font-bold text-sertena-green uppercase tracking-widest">
              Servicios Técnicos Nacionales
            </span>
          </div>
        </Link>

        {/* Middle Message */}
        <div className="my-auto relative z-10 max-w-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-green/10 text-sertena-green border border-sertena-green/20 mb-6">
            MÓDULO DE ADMINISTRACIÓN
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Control Operativo para el Sector Industrial
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed text-sm">
            Acceda a la consola centralizada de Clientes SERTENA para coordinar marcas de confianza, clasificar categorías de servicio, registrar modelos técnicos y supervisar el personal especializado.
          </p>
        </div>

        {/* Footer Branding */}
        <div className="flex items-center justify-between text-xs text-slate-500 relative z-10">
          <p>© 2026 SERTENA. Consola centralizada de gestión.</p>
          <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors duration-200">
            <ArrowLeftIcon className="h-3 w-3" />
            Volver a la Web Pública
          </Link>
        </div>
      </div>

      {/* Columna Derecha: Formulario (Visible siempre) */}
      <div className="flex flex-col justify-center flex-1 px-6 py-12 lg:px-24 bg-slate-950">
        
        {/* Cabecera del Logo en Móvil (Oculto en Escritorio) */}
        <div className="mx-auto w-full max-w-md lg:hidden mb-10 flex flex-col items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue text-white shadow-md">
              <WrenchScrewdriverIcon className="h-7 w-7" />
            </div>
            <span className="text-2xl font-black tracking-widest text-white">SERTENA</span>
          </Link>
          <span className="text-[10px] font-bold text-sertena-green uppercase mt-2">
            Servicios Técnicos Nacionales
          </span>
        </div>

        {/* Contenedor del Formulario Activo */}
        <div className="mx-auto w-full max-w-md bg-slate-900/40 p-8 rounded-2xl border border-slate-800 backdrop-blur shadow-2xl">
          <Outlet />
        </div>

        {/* Enlace móvil de vuelta */}
        <div className="mt-8 text-center text-xs lg:hidden">
          <Link to="/" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-white transition-colors">
            <ArrowLeftIcon className="h-3 w-3" />
            Volver a la Web Pública
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
