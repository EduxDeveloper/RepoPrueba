/**
 * LAYOUT PORTAL PÚBLICO (PUBLICLAYOUT.JSX)
 * Clientes SERTENA - Frontend
 */

import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { WrenchScrewdriverIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export const PublicLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Enlaces de navegación con sus rutas correspondientes
  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Clientes', path: '/clientes' },
    { name: 'Sobre nosotros', path: '/sobre-nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* CABECERA (NAVBAR) DE SERTENA */}
      <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
          {/* Logo Corporativo */}
          <div className="flex lg:flex-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sertena-blue text-white shadow-md">
                <WrenchScrewdriverIcon className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-sertena-blue">
                  SERTENA
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-sertena-green">
                  Servicios Técnicos
                </span>
              </div>
            </Link>
          </div>

          {/* Menú de Hamburguesa (Mobile) */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Enlaces de Navegación de Escritorio */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-sertena-blue border-b-2 border-sertena-green pb-1'
                    : 'text-slate-600 hover:text-sertena-blue pb-1'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Botón de Acceso Privado */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link
              to="/admin/login"
              className="rounded-lg bg-sertena-blue px-4 py-2 text-sm font-semibold text-white shadow hover:bg-sertena-blue-navy hover:shadow-lg transition-all duration-300"
            >
              Acceso Clientes
            </Link>
          </div>
        </nav>

        {/* Menú Móvil Desplegable */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-sm" />
            <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-slate-950/10">
              <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sertena-blue text-white">
                    <WrenchScrewdriverIcon className="h-6 w-6" />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-sertena-blue">SERTENA</span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-slate-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-slate-100">
                  <div className="space-y-2 py-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block rounded-lg px-3 py-2 text-base font-semibold leading-7 ${
                          isActive(link.path)
                            ? 'bg-slate-50 text-sertena-blue'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <div className="py-6">
                    <Link
                      to="/admin/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-lg bg-sertena-blue px-3 py-2.5 text-center text-base font-semibold leading-7 text-white shadow hover:bg-sertena-blue-navy"
                    >
                      Acceso Clientes
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* RENDERIZADO DE LA PÁGINA ESPECÍFICA */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* PIE DE PÁGINA (FOOTER) PROFESIONAL */}
      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Columna Info de la Empresa */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sertena-green text-slate-950">
                  <WrenchScrewdriverIcon className="h-5 w-5" />
                </div>
                <span className="text-lg font-bold tracking-tight text-white">SERTENA</span>
              </div>
              <p className="mt-4 text-sm text-slate-400 max-w-sm">
                Expertos líderes en servicios técnicos industriales y residenciales en refrigeración, aire acondicionado, calderas, automatización y mantenimiento a gran escala.
              </p>
            </div>

            {/* Enlaces de Interés */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-slate-200 uppercase">Enlaces</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="hover:text-white transition-colors duration-200">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto Directo */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-slate-200 uppercase">Contacto Directo</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-sertena-green">📞</span>
                  <span>+503 2776-4300</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-sertena-green">✉️</span>
                  <span>soporte@sertena.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-sertena-green">📍</span>
                  <span>San Salvador, El Salvador</span>
                </li>
              </ul>
            </div>
          </div>

          <hr className="my-8 border-slate-800" />

          {/* Derechos de Autor y Conexión de Redes */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>Servicios Técnicos Nacionales - SERTENA © 2026. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white">Políticas de Privacidad</a>
              <a href="#" className="hover:text-white">Términos de Servicio</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
