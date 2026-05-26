/**
 * PÁGINA DE INICIO - PÚBLICA (HOME.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  WrenchIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  HandThumbUpIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

export const Home = () => {
  return (
    <div className="bg-white">
      {/* 1. HERO SECTION (EXPERTO EN SERVICIOS TÉCNICOS) */}
      <section className="relative bg-slate-900 py-24 sm:py-32 overflow-hidden">
        {/* Imagen decorativa de fondo con overlay oscuro */}
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900/90 z-0"></div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center sm:text-left">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-green/10 text-sertena-green border border-sertena-green/20 mb-6">
              Servicios Técnicos Especializados
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl uppercase leading-tight">
              Expertos en Servicios <br />
              <span className="text-sertena-green">Técnicos Industriales</span> <br />
              y Residenciales
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Confíe en nosotros para darle mantenimiento, reponer o construir desde cero sus proyectos técnicos. Ofrecemos soluciones integrales y confiables a la medida de su empresa.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start">
              <Link
                to="/contacto"
                className="rounded-lg bg-sertena-green px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-md hover:bg-sertena-green-dark hover:text-white transition-all duration-300 w-full sm:w-auto text-center"
              >
                Solicitar Cotización
              </Link>
              <Link
                to="/servicios"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 transition-all duration-300 w-full sm:w-auto text-center"
              >
                Nuestros Servicios
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN DE MISIÓN Y VISIÓN (CON IMÁGENES COMPONENTES) */}
      <section className="py-24 sm:py-32 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Tarjeta de Misión */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue text-white shadow">
                <ShieldCheckIcon className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-sertena-blue sm:text-4xl uppercase">
                Nuestra Misión
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Ofrecer servicios técnicos industriales de la más alta calidad que garanticen eficiencia, seguridad y durabilidad en los equipos y sistemas de nuestros clientes, contribuyendo al desarrollo de sus negocios y hogares con soluciones profesionales, ágiles y personalizadas.
              </p>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/9]">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800" 
                  alt="Misión industrial" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Tarjeta de Visión */}
            <div className="flex flex-col justify-center space-y-6 lg:mt-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-green text-slate-950 shadow">
                <LightBulbIcon className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-sertena-blue sm:text-4xl uppercase">
                Nuestra Visión
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Ser la empresa líder y referente en servicios técnicos industriales en toda la región, reconocida por nuestra constante innovación, excelencia en el servicio al cliente y la confianza absoluta que generamos en cada mantenimiento preventivo y correctivo realizado.
              </p>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 aspect-[16/9]">
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800" 
                  alt="Visión técnica" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. NUESTROS VALORES */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-sertena-blue sm:text-4xl uppercase">
              Nuestros Valores
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Los pilares que sostienen cada una de nuestras operaciones y fortalecen la relación con nuestros clientes.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-5xl sm:mt-20 lg:mt-24">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4 sm:grid-cols-2">
              
              {/* Valor 1: Compromiso */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                <dt className="flex flex-col items-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                    <ShieldCheckIcon className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-bold text-sertena-blue uppercase">Compromiso</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  Nos dedicamos plenamente a resolver cada requerimiento técnico con la máxima responsabilidad.
                </dd>
              </div>

              {/* Valor 2: Calidad */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                <dt className="flex flex-col items-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                    <WrenchIcon className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-bold text-sertena-blue uppercase">Calidad</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  Utilizamos insumos originales y mano de obra altamente especializada en cada intervención.
                </dd>
              </div>

              {/* Valor 3: Innovación */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                <dt className="flex flex-col items-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                    <LightBulbIcon className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-bold text-sertena-blue uppercase">Innovación</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  Aplicamos nuevas tecnologías e instrumentación avanzada para diagnósticos exactos.
                </dd>
              </div>

              {/* Valor 4: Confianza */}
              <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                <dt className="flex flex-col items-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sertena-blue/10 text-sertena-blue">
                    <HandThumbUpIcon className="h-6 w-6" />
                  </div>
                  <span className="text-lg font-bold text-sertena-blue uppercase">Confianza</span>
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-600">
                  Construimos relaciones duraderas basadas en la honestidad y la transparencia total.
                </dd>
              </div>

            </dl>
          </div>
        </div>
      </section>

      {/* 4. BANNER CTA DE LLAMADO A LA ACCIÓN */}
      <section className="bg-sertena-blue text-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              ¿Listo para potenciar su infraestructura?
            </h2>
            <p className="mt-3 text-slate-300">
              Nuestro equipo técnico está listo para atender emergencias, mantenimientos calendarizados o planificar nuevas instalaciones industriales.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 w-full md:w-auto justify-center">
            <Link
              to="/contacto"
              className="rounded-lg bg-sertena-green px-6 py-3 text-sm font-semibold text-slate-950 shadow hover:bg-sertena-green-dark hover:text-white transition-all duration-300"
            >
              Contactar Soporte
            </Link>
            <Link
              to="/servicios"
              className="rounded-lg border border-slate-500 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-all duration-300"
            >
              Ver Catálogo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
