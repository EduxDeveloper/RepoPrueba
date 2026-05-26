/**
 * PÁGINA DE CLIENTES - PÚBLICA (CLIENTES.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheckIcon, StarIcon } from '@heroicons/react/24/solid';

export const Clients = () => {
  // Empresas aliadas referenciales en la imagen
  const clientLogos = [
    { name: 'LA ÚNICA', color: 'bg-emerald-950 text-emerald-100' },
    { name: 'EL ROSAL', color: 'bg-blue-950 text-blue-100' },
    { name: 'FÁTIMA', color: 'bg-teal-950 text-teal-100' },
    { name: 'ALCALDÍA', color: 'bg-slate-900 text-slate-100' },
    { name: 'HOTEL REY', color: 'bg-indigo-950 text-indigo-100' },
    { name: 'GRUPO LIMA', color: 'bg-zinc-900 text-zinc-100' },
  ];

  // Testimonios de clientes corporativos reales/ficticios de SERTENA
  const testimonials = [
    {
      quote: 'El soporte de SERTENA en nuestras calderas de vapor redujo los paros imprevistos de planta en un 35%. Su respuesta de soporte en campo es inmediata y sumamente calificada.',
      author: 'Ing. Carlos Mendoza',
      position: 'Gerente de Mantenimiento de El Rosal',
      stars: 5,
    },
    {
      quote: 'Llevamos más de tres años trabajando el mantenimiento preventivo de nuestros sistemas de aire acondicionado chillers con SERTENA. Destacan por su puntualidad y transparencia en los informes técnicos.',
      author: 'Ing. Roxana Guerrero',
      position: 'Directora de Planta La Única',
      stars: 5,
    },
    {
      quote: 'Su servicio técnico e instrumentación en tableros eléctricos nos brindó la estabilidad requerida para automatizar el sistema hidroneumático de nuestras instalaciones principales.',
      author: 'Ing. Ricardo Alvarenga',
      position: 'Coordinador de Infraestructura Fátima',
      stars: 5,
    },
  ];

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Cabecera Principal */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-green/10 text-sertena-green border border-sertena-green/20 mb-4">
            Alianzas de Confianza
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-sertena-blue sm:text-4xl uppercase">
            Nuestros <span className="text-sertena-green">Clientes</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Trabajamos mano a mano con empresas líderes del sector alimentario, manufacturero, hotelero y residencial a nivel nacional, superando estándares de rendimiento.
          </p>
        </div>

        {/* 1. SECCIÓN: CLIENTES QUE CONFÍAN EN NOSOTROS (LOGOTIPOS MOCKUP) */}
        <div className="rounded-3xl bg-slate-50 p-8 sm:p-12 border border-slate-200 shadow-sm text-center mb-24">
          <h2 className="text-xl font-extrabold text-sertena-blue tracking-tight uppercase mb-8">
            Marcas que confían en <span className="text-sertena-green">nosotros</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-center">
            {clientLogos.map((logo) => (
              <div
                key={logo.name}
                className={`flex h-16 items-center justify-center rounded-xl font-black text-xs tracking-widest shadow border border-slate-200 transition-all duration-300 hover:scale-105 ${logo.color}`}
              >
                {logo.name}
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-slate-500 max-w-lg mx-auto">
            Trabajamos con empresas grandes, medianas, pequeños negocios y hogares de todo tipo, brindando el mismo nivel de profesionalismo, calidad y adaptándonos a todo presupuesto y necesidad.
          </p>
        </div>

        {/* 2. SECCIÓN: EXPERIENCIAS DE ÉXITO (TESTIMONIOS) */}
        <div className="mb-24">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-2xl font-extrabold text-sertena-blue uppercase">
              Experiencias de Éxito
            </h2>
            <p className="mt-2 text-slate-600 text-sm">
              Así valoran las gerencias técnicas nuestro acompañamiento técnico continuo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between bg-white border border-slate-200 p-8 rounded-2xl shadow hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Estrellas */}
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {[...Array(t.stars)].map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="text-sm font-bold text-sertena-blue">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. SECCIÓN: ¿QUIERES SER NUESTRO PRÓXIMO CLIENTE SATISFECHO? */}
        <div className="rounded-3xl bg-sertena-blue text-white p-8 sm:p-16 border border-sertena-blue-navy shadow-2xl relative overflow-hidden">
          {/* Adornos */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 rounded-full bg-sertena-green/10 blur-2xl"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sertena-green text-slate-950 shadow mb-6 animate-bounce">
              <ShieldCheckIcon className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl text-white">
              ¿Quieres ser nuestro próximo cliente satisfecho?
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed text-sm">
              Descargue nuestra APP corporativa o contáctenos por medio de nuestros canales de comunicación oficiales. Estaremos listos para elevar el estándar técnico de sus instalaciones. ¡Agenda una consultoría hoy mismo con nuestros especialistas!
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="#"
                className="rounded-lg bg-sertena-green px-6 py-3 text-sm font-bold text-slate-950 hover:bg-sertena-green-dark hover:text-white transition-all duration-300 text-center"
              >
                Descargar APP
              </a>
              <Link
                to="/contacto"
                className="rounded-lg border border-slate-500 px-6 py-3 text-sm font-bold text-white hover:bg-slate-800 transition-all duration-300 text-center"
              >
                Contactar Ahora
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Clients;
