"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export const AdminMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* Botón hamburguesa solo en pantallas pequeñas */}
      <button
        onClick={toggleSidebar}
        className="absolute top-4 left-4 z-50 bg-slate-700 text-white p-2 rounded-md shadow-lg hover:bg-slate-600 transition-colors lg:hidden"
        aria-label="Toggle admin menu"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay para cerrar sidebar en pantallas pequeñas */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar para pantallas pequeñas */}
      <aside
        className={`
            absolute top-0 left-0 h-full w-[250px] bg-slate-700 text-white 
            transform transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:static lg:translate-x-0 lg:w-full lg:flex lg:flex-row lg:justify-between lg:items-center lg:h-auto lg:bg-inherit
        `}
      >
        {/* Título solo visible en sidebar (pantallas pequeñas) */}
        <div className="p-4 pt-6 border-b border-slate-600 lg:hidden">
          <h2 className="text-lg font-semibold text-center">Admin Panel</h2>
        </div>

        {/* Menú para pantallas grandes (barra superior) */}
        <nav className="hidden lg:flex w-full lg:mb-6  bg-slate-700 py-5">
          <ul className="flex w-full gap-4 justify-center items-center">
            <li>
              <Link
                href="/admin"
                className="py-2 px-3 rounded hover:bg-slate-500 transition-colors"
                onClick={closeSidebar}
              >
                Admin Home
              </Link>
            </li>
            <li>
              <Link
                href="/admin/countries"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Paises
              </Link>
            </li>
            <li>
              <Link
                href="/admin/users"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Usuarios
              </Link>
            </li>
            <li>
              <Link
                href="/admin/companies"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Instituciones
              </Link>
            </li>
            <li>
              <Link
                href="/admin/suscriptions"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Suscripciones
              </Link>
            </li>
            <li>
              <Link
                href="/admin/plans"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Planes
              </Link>
            </li>
            <li>
              <Link
                href="/admin/qrcode"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                QRs
              </Link>
            </li>
            <li>
              <Link
                href="/admin/products"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/admin/orders"
                className="py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Orders
              </Link>
            </li>
          </ul>
        </nav>

        {/* Menú sidebar para pantallas pequeñas */}
        <nav className="p-4 lg:hidden">
          <ul className="space-y-2">
            <li>
              <Link
                href="/admin"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Admin Home
              </Link>
            </li>
            <li>
              <Link
                href="/admin/countries"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Paises
              </Link>
            </li>
            <li>
              <Link
                href="/admin/users"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Usuarios
              </Link>
            </li>
            <li>
              <Link
                href="/admin/companies"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Instituciones
              </Link>
            </li>
            <li>
              <Link
                href="/admin/suscriptions"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Suscripciones
              </Link>
            </li>
            <li>
              <Link
                href="/admin/plans"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Planes
              </Link>
            </li>
            <li>
              <Link
                href="/admin/qrcode"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                QRs
              </Link>
            </li>
            <li>
              <Link
                href="/admin/products"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/admin/orders"
                className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
                onClick={closeSidebar}
              >
                Orders
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};
