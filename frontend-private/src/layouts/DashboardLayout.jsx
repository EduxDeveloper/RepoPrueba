/**
 * LAYOUT PANEL DE CONTROL PRIVADO (DASHBOARDLAYOUT.JSX)
 * Clientes SERTENA - Frontend
 */

import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import {
  Squares2X2Icon,
  BookmarkSquareIcon,
  TagIcon,
  UserGroupIcon,
  WrenchIcon,
  UsersIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Enlaces del panel administrativo correspondientes a los 5 CRUDs obligatorios
  const menuItems = [
    { name: 'Resumen', path: '/admin/dashboard', icon: Squares2X2Icon },
    { name: 'Marcas (Brands)', path: '/admin/brands', icon: TagIcon },
    { name: 'Categorías', path: '/admin/categories', icon: BookmarkSquareIcon },
    { name: 'Modelos (Models)', path: '/admin/models', icon: WrenchIcon },
    { name: 'Empleados', path: '/admin/employees', icon: UserGroupIcon },
    { name: 'Usuarios Admin', path: '/admin/users', icon: UsersIcon },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path;

  // Obtener el nombre del módulo actual para mostrar en la cabecera
  const currentModule = menuItems.find((item) => isActive(item.path))?.name || 'Panel de Control';

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900 text-slate-100">
      
      {/* 1. SIDEBAR DE ESCRITORIO (FIJO A LA IZQUIERDA) */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-slate-950 border-r border-slate-800">
        {/* Cabecera del Sidebar */}
        <div className="flex h-16 items-center justify-between px-6 bg-slate-950/50 border-b border-slate-800">
          <Link to="/admin/dashboard" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sertena-green text-slate-950 shadow-md">
              <WrenchIcon className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-widest text-white uppercase">SERTENA</span>
              <span className="text-[9px] font-semibold text-sertena-green tracking-wider uppercase">ADMIN PORTAL</span>
            </div>
          </Link>
        </div>

        {/* Cuerpo del Sidebar - Menú de Opciones */}
        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-sertena-blue text-white shadow-lg'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer del Sidebar - Info de Usuario y Cerrar Sesión */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3 mb-4 px-2">
            <img
              src={user?.image || 'https://res.cloudinary.com/dyd82jkzp/image/upload/v1672322312/default-avatar_k8q1an.png'}
              alt={user?.name || 'Admin'}
              className="h-10 w-10 rounded-full border border-sertena-green object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-red-950/20 text-red-400 border border-red-900/30 hover:bg-red-900/40 hover:text-white transition-all duration-300"
          >
            <ArrowLeftOnRectangleIcon className="h-4 w-4" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* 2. MENU MOVIL DESPLEGABLE */}
      {sidebarOpen && (
        <div className="relative z-50 md:hidden" role="dialog" aria-modal="true">
          {/* Fondo difuminado */}
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" />
          
          <div className="fixed inset-y-0 left-0 flex w-full max-w-xs bg-slate-950">
            <div className="flex flex-col flex-1 pb-4">
              <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
                <span className="text-lg font-extrabold tracking-widest text-white">SERTENA</span>
                <button
                  type="button"
                  className="rounded-md p-1.5 text-slate-400 hover:text-white"
                  onClick={() => setSidebarOpen(false)}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              
              <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        isActive(item.path)
                          ? 'bg-sertena-blue text-white shadow'
                          : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-4 px-2">
                  <img
                    src={user?.image || 'https://res.cloudinary.com/dyd82jkzp/image/upload/v1672322312/default-avatar_k8q1an.png'}
                    alt="Perfil"
                    className="h-10 w-10 rounded-full border border-sertena-green object-cover"
                  />
                  <div className="truncate">
                    <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-red-950/20 text-red-400 border border-red-900/30 hover:bg-red-900/40"
                >
                  <ArrowLeftOnRectangleIcon className="h-4 w-4" />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. AREA DE CONTENIDO (DERECHA) */}
      <div className="flex flex-col flex-1 overflow-hidden bg-slate-900">
        
        {/* Cabecera Superior del Dashboard (Navbar) */}
        <header className="flex h-16 shrink-0 items-center justify-between px-6 bg-slate-950/50 border-b border-slate-800">
          
          {/* Botón menú móvil y Título */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-white md:text-xl">
              {currentModule}
            </h1>
          </div>

          {/* Estado del Sistema */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sertena-green/10 text-sertena-green border border-sertena-green/20">
              <span className="h-1.5 w-1.5 rounded-full bg-sertena-green animate-ping"></span>
              Conexión Segura
            </span>
            <Link to="/" className="text-xs font-semibold text-sertena-green hover:underline">
              Ver Web Pública
            </Link>
          </div>
        </header>

        {/* Contenido Dinámico de la Página */}
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-slate-900 to-slate-950">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
