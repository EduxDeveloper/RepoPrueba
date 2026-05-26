/**
 * PÁGINA SOBRE NOSOTROS - PÚBLICA (ABOUT.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import {
  UserGroupIcon,
  AcademicCapIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

export const About = () => {
  return (
    <div className="bg-white">
      {/* 1. SECCIÓN DE BIENVENIDA */}
      <section className="relative bg-slate-900 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-green/10 text-sertena-green border border-sertena-green/20 mb-4">
            Nuestra Historia
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl uppercase">
            Sobre <span className="text-sertena-green">Nosotros</span>
          </h1>
          <p className="mt-4 text-md text-slate-300 max-w-xl mx-auto">
            Conozca la trayectoria, los ingenieros calificados y los valores de excelencia técnica que definen a Servicios Técnicos Nacionales.
          </p>
        </div>
      </section>

      {/* 2. ¿QUIÉNES SOMOS? */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Contenido Quiénes somos */}
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-sertena-blue sm:text-4xl uppercase">
                ¿Quiénes Somos?
              </h2>
              <p className="text-md leading-relaxed text-slate-600">
                En <strong>SERTENA</strong> somos especialistas en servicios técnicos industriales, brindando soluciones integrales en construcción, mantenimiento y reparación de equipos de frío y calor para restaurantes, sistemas de aire acondicionado en empresas y hogares, así como proyectos de infraestructura técnica.
              </p>
              <p className="text-md leading-relaxed text-slate-600">
                Nacimos en El Salvador y hoy expandimos nuestras operaciones a toda la región, llevando nuestra experiencia, soporte continuo y un fuerte compromiso a cada cliente que deposita su confianza en nuestro equipo de ingeniería.
              </p>

              {/* Pequeña fila de estadísticas internas */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                <div>
                  <p className="text-3xl font-extrabold text-sertena-blue">10+</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Años de Exp</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-sertena-green">500+</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Proyectos Ok</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-sertena-blue">24/7</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Soporte Técnico</p>
                </div>
              </div>
            </div>

            {/* Imagen Principal de Quiénes Somos */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
                  alt="Equipo técnico en planta"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sertena-green text-slate-950">
                  <ShieldCheckIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900 uppercase">ISO 9001:2015</p>
                  <p className="text-[10px] text-slate-500">Mano de Obra Certificada</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CAPACIDAD TÉCNICA E INGENIERÍA */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-2xl font-extrabold text-sertena-blue uppercase">Nuestra Capacidad Técnica</h2>
            <p className="mt-2 text-slate-600 text-sm">
              Invertimos continuamente en la capacitación de nuestro personal y en tecnología avanzada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                <UserGroupIcon className="h-6 w-6" />
              </div>
              <h3 className="text-md font-bold text-sertena-blue uppercase">Ingenieros Certificados</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Todo nuestro personal de campo cuenta con títulos técnicos avanzados y certificaciones industriales para calderas y electricidad.
              </p>
            </div>

            {/* Item 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                <AcademicCapIcon className="h-6 w-6" />
              </div>
              <h3 className="text-md font-bold text-sertena-blue uppercase">Capacitación Anual</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Actualizamos constantemente a nuestro personal técnico en el extranjero sobre normativas ambientales de refrigerantes ecológicos.
              </p>
            </div>

            {/* Item 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <h3 className="text-md font-bold text-sertena-blue uppercase">Seguridad Industrial</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Cumplimos estrictamente con normas OSHA y de seguridad ocupacional, asegurando cero incidentes laborales en sus plantas productivas.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
