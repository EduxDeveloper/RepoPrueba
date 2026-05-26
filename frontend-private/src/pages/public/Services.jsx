/**
 * PÁGINA DE SERVICIOS - PÚBLICA (SERVICES.JSX)
 * Clientes SERTENA - Frontend
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  WrenchScrewdriverIcon,
  CpuChipIcon,
  BoltIcon,
  FireIcon,
  CloudIcon,
  BeakerIcon,
} from '@heroicons/react/24/outline';

export const Services = () => {
  // Catálogo de servicios técnicos basados en la referencia de SERTENA
  const servicesList = [
    {
      id: 1,
      title: 'Conexiones Eléctricas',
      description: 'Diseño, montaje y mantenimiento correctivo de redes eléctricas de baja, media y alta tensión, tableros de control e instrumentación industrial especializada.',
      icon: BoltIcon,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 2,
      title: 'Mantenimiento de Motores',
      description: 'Bobinado, balanceo y calibración preventiva de motores trifásicos, servomotores y generadores de energía industrial para asegurar continuidad operativa.',
      icon: CpuChipIcon,
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 3,
      title: 'Equipos de Calor, Vapor y Calderas',
      description: 'Mantenimiento integral, desincrustación, análisis de gases de combustión y reparación de calderas industriales, intercambiadores de calor y calentadores.',
      icon: FireIcon,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 4,
      title: 'Aire Acondicionado e Inyección',
      description: 'Instalación, carga de refrigerante y limpieza de sistemas de climatización centralizada, chillers, cámaras frías industriales y sistemas de ventilación forzada.',
      icon: CloudIcon,
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 5,
      title: 'Tanques e Hidroneumáticos',
      description: 'Pruebas hidrostáticas, calibración de presostatos y mantenimiento a tanques de almacenamiento de gas GLP, sistemas hidroneumáticos de presión constante.',
      icon: BeakerIcon,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 6,
      title: 'Soporte y Diagnóstico 24/7',
      description: 'Atención inmediata a fallos en plantas productivas, diagnósticos computarizados y planes estructurados de mantenimiento preventivo anual (PMA).',
      icon: WrenchScrewdriverIcon,
      image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Cabecera de Página */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sertena-blue/10 text-sertena-blue border border-sertena-blue/20 mb-4">
            Catálogo Industrial
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-sertena-blue sm:text-4xl uppercase">
            Nuestros <span className="text-sertena-green">Servicios</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Brindamos un portafolio de soporte de alta ingeniería técnica que abarca desde la consultoría inicial hasta intervenciones correctivas de emergencia en plantas industriales y residenciales.
          </p>
        </div>

        {/* Grid de Tarjetas de Servicio */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {servicesList.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="flex flex-col items-start justify-between bg-white border border-slate-200 rounded-2xl shadow overflow-hidden hover-scale"
              >
                {/* Imagen del Servicio */}
                <div className="relative w-full h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                  {/* Icono Flotante */}
                  <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-sertena-green text-slate-950 shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Contenido de la Tarjeta */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-sertena-blue uppercase tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to="/contacto"
                      className="inline-flex items-center gap-1 text-xs font-bold text-sertena-green hover:text-sertena-green-dark hover:underline uppercase"
                    >
                      Solicitar este servicio
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Nota técnica final */}
        <div className="mt-20 rounded-2xl bg-sertena-blue/5 border border-sertena-blue/10 p-8 text-center max-w-3xl mx-auto">
          <h3 className="text-lg font-semibold text-sertena-blue uppercase">¿Requiere un proyecto a gran escala a nivel nacional?</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Nuestro equipo cuenta con certificaciones internacionales y equipamiento especializado para montajes industriales complejos de calderas de vapor y plantas enfriadoras completas (Chillers).
          </p>
          <Link
            to="/contacto"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-sertena-blue px-4 py-2 text-xs font-bold text-white shadow hover:bg-sertena-blue-navy"
          >
            Hablar con un Ingeniero Técnico
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Services;
