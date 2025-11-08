#!/bin/bash

# ===============================================
# SCRIPT DE APLICACIÓN DE ESTILOS Y ESTRUCTURA V3
# ===============================================

# --- 1. CONFIGURACIÓN BASE Y ESTILOS UNIVERSALES ---

echo "-> 1. Actualizando tailwind.config.ts (Definición de colores de tema)"
cat <<EOF > 'tailwind.config.ts'
import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class', // Habilitar dark mode por clase
  theme: {
    extend: {
      colors: {
        // Colores base para un look moderno y de salud
        'primary-blue': 'var(--primary-blue)',
        'secondary-blue': 'var(--secondary-blue)',
        'accent-green': 'var(--accent-green)',
        'base-light': 'var(--base-light)',
        'base-dark': 'var(--base-dark)',
        // Colores de fondo/texto
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'card-bg': 'var(--card-bg)', // Nuevo para contenedores internos
      },
      spacing: {
        "1/6": "16.666667%",
        "1/8": "12.5%",
      },
    },
  },
  plugins: [],
} satisfies Config;
EOF

echo "-> 2. Actualizando src/app/globals.css (Paleta más viva y nuevo color de tarjeta)"
cat <<EOF > 'src/app/globals.css'
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definición del tema CLARO (por defecto) */
:root {
  --primary-blue: #0ea5e9; /* sky-500 (Acción principal) */
  --secondary-blue: #06b6d4; /* cyan-500 (Acción secundaria) */
  --accent-green: #4ade80; /* green-400 (Éxito, WhatsApp) - Más brillante */
  
  --base-light: #f3f4f6; /* Fondo principal claro (gray-100) - Un poco más de contraste que blanco puro */
  --base-dark: #1f2937; /* Gray-800 (Fondo de Navbar y Headers) */
  
  --background: var(--base-light);
  --foreground: #111827; /* Texto principal oscuro (gray-900) */
  --card-bg: #ffffff; /* Fondo de tarjetas en modo claro */
}

/* Definición del tema OSCURO */
.dark {
  --primary-blue: #38bdf8; /* sky-400 */
  --secondary-blue: #06b6d4; /* cyan-500 */
  --accent-green: #4ade80; /* green-400 */
  
  --base-light: #1f2937; /* Gray-800 (Fondo de Navbar y Headers) */
  --base-dark: #0f172a; /* slate-900 (Fondo principal oscuro) */

  --background: var(--base-dark);
  --foreground: #f3f4f6; /* Texto principal claro */
  --card-bg: #1f2937; /* Fondo de tarjetas en modo oscuro (Gray-800) */
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: Arial, Helvetica, sans-serif;
  transition: background-color 0.3s, color 0.3s; /* Transición suave */
}

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  /* Usar card-bg que es blanco en light y gris oscuro en dark */
  -webkit-box-shadow: 0 0 0px 1000px var(--card-bg) inset !important;
  -webkit-text-fill-color: var(--foreground) !important;
  transition: background-color 5000s ease-in-out 0s;
}
EOF

echo "-> 3. Actualizando src/components/theme/ThemeToggle.tsx (Mejora de contraste del botón)"
mkdir -p src/components/theme
cat <<EOF > 'src/components/theme/ThemeToggle.tsx'
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.add(savedTheme === "dark" ? "dark" : "light");
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.add("light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      // Clases explícitas para alto contraste y color temático
      className="p-2 rounded-full transition-colors duration-200 
                 text-primary-blue dark:text-sky-400 
                 hover:bg-sky-100/50 dark:hover:bg-slate-700"
      aria-label="Toggle Dark Mode"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};
EOF

# --- 2. LAYOUTS Y FONDOS UNIVERSALES ---

echo "-> 4. Creando src/components/navbar/ConditionalNavbar.tsx"
mkdir -p src/components/navbar
cat <<EOF > 'src/components/navbar/ConditionalNavbar.tsx'
"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const NO_NAVBAR_ROUTES = ["/helpme/"];

const ConditionalNavbar = () => {
  const pathname = usePathname();

  const isPublicHelpRoute = NO_NAVBAR_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isPublicHelpRoute) {
    return null;
  }

  return <Navbar />;
};

export default ConditionalNavbar;
EOF

echo "-> 5. Actualizando src/app/layout.tsx"
cat <<EOF > 'src/app/layout.tsx'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer/Footer";
import ConditionalNavbar from "@/components/navbar/ConditionalNavbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HelpMe - Tu perfil de seguridad",
  description: "Acceso rápido a información vital en emergencias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="light"> 
      <body
        className={\`\${geistSans.variable} \${geistMono.variable} antialiased\`}
      >
        {/* El fondo universal se define aquí y usa las variables CSS */}
        <div className="grid grid-rows-[auto_1fr_auto] min-h-screen bg-background text-foreground">
          <ConditionalNavbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
EOF

echo "-> 6. Actualizando layouts de autenticación para usar el fondo global (src/app/(auth)/layout.tsx)"
cat <<EOF > 'src/app/(auth)/layout.tsx'
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-background text-foreground py-10">
      {children}
    </div>
  );
}
EOF

echo "-> 7. Actualizando layouts de administración para usar el fondo global (src/app/(private)/admin/layout.tsx)"
cat <<EOF > 'src/app/(private)/admin/layout.tsx'
import React from "react";
import { AdminMenu } from "@/components/admin/AdminMenu";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col w-screen h-full bg-background text-foreground relative ">
      <AdminMenu />
      <main className="min-h-[calc(100vh-64px)] p-4">
        <div className="pt-16 lg:pt-0">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
EOF

echo "-> 8. Actualizando layouts de usuario para usar el fondo global (src/app/(private)/user/layout2.tsx)"
cat <<EOF > 'src/app/(private)/user/layout2.tsx'
"use client";
import React from "react";
import Link from "next/link";
import { useUserStore } from "@/store/user/user-store";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  const user = useUserStore((state) => state.user);

  return (
    <div className="flex w-screen min-h-[calc(100vh-64px)] bg-background text-foreground">
      {/* Sidebar usa bg-card-bg para contrastar con el fondo universal */}
      <aside className="w-[200px] bg-card-bg text-foreground p-4 shadow-xl dark:shadow-gray-900 border-r border-gray-200 dark:border-gray-700">
        <nav className="sticky top-4">
          <ul className="space-y-2">
            <li>
              <Link href={\`/user/\${user?.id}\`} className="block py-2 text-primary-blue dark:text-sky-400 hover:text-secondary-blue font-semibold transition-colors">
                Mi Cuenta
              </Link>
            </li>
            <li>
              <Link href="/user/orders" className="block py-2 hover:text-primary-blue transition-colors">
                Mis Órdenes
              </Link>
            </li>
             <li>
              <Link href="/user/suscriptions" className="block py-2 hover:text-primary-blue transition-colors">
                Mis Suscripciones
              </Link>
            </li>
            <li>
              <Link href={\`/user/edit\`} className="block py-2 hover:text-primary-blue transition-colors">
                Editar Usuario
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto p-8">{children}</main>
    </div>
  );
};

export default UserLayout;
EOF

# --- 3. PUBLICIDAD EN HOME PAGE ---

echo "-> 9. Creando src/components/home/FeatureSection.tsx (Publicidad con íconos)"
mkdir -p src/components/home
cat <<EOF > 'src/components/home/FeatureSection.tsx'
"use client";

import React from 'react';
import { QrCode, LocateFixed, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: LocateFixed,
    title: "Geolocalización Instantánea",
    description: "Al escanear el QR, tu contacto de emergencia recibe la ubicación precisa del incidente para una asistencia inmediata.",
    color: "text-primary-blue",
  },
  {
    icon: QrCode,
    title: "Perfil Médico Vital",
    description: "Acceso a información crucial (alergias, medicamentos, patologías) protegida por un PIN de seguridad para uso exclusivo del personal de salud.",
    color: "text-secondary-blue",
  },
  {
    icon: Zap,
    title: "Contacto Directo Rápido",
    description: "Un toque para llamar o enviar WhatsApp a los contactos de emergencia, eliminando barreras y segundos críticos.",
    color: "text-accent-green",
  },
  {
    icon: ShieldCheck,
    title: "Máxima Privacidad",
    description: "Tú controlas qué información es visible. Los datos sensibles están encriptados y solo son accesibles con tu PIN seguro.",
    color: "text-red-500",
  },
];

const FeatureSection = () => {
  return (
    <div className="container mx-auto p-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-primary-blue dark:text-sky-400 border-b border-gray-300 dark:border-gray-700 pb-4">
        Características Clave del Servicio
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-card-bg p-6 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
          >
            <feature.icon size={48} className={\`\${feature.color} mb-4\`} />
            <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
EOF

echo "-> 10. Actualizando src/app/page.tsx (Integración de la publicidad)"
cat <<EOF > 'src/app/page.tsx'
import FeaturedList from "@/components/products/FeaturedList";
import FeatureSection from "@/components/home/FeatureSection";

export default async function Home() {
  return (
    <div className="flex flex-col items-center justify-start w-full h-full bg-background text-foreground min-h-[calc(100vh-64px-72px)]">
      <div className="w-full text-center bg-primary-blue/10 dark:bg-primary-blue/20 py-16 mb-10 shadow-lg">
          <h1 className="text-5xl font-extrabold text-primary-blue dark:text-sky-400 mb-4">
            Tu Seguridad en un Código
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto px-4 text-gray-700 dark:text-gray-300">
            Una solución simple y eficaz para emergencias, diseñada para proteger a quienes más quieres.
          </p>
      </div>

      <FeatureSection />
      
      <div className="mt-10 mb-10 w-full max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-secondary-blue dark:text-cyan-500">
          Productos Destacados
        </h2>
        <FeaturedList />
      </div>
    </div>
  );
}
EOF

# --- 4. ACTUALIZACIÓN DE COMPONENTES PARA USAR CARD-BG Y ESTILOS CONSISTENTES ---

echo "-> 11. Estilizando src/components/navbar/Navbar.tsx"
cat <<EOF > 'src/components/navbar/Navbar.tsx'
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaCartShopping } from "react-icons/fa6";

import { useCartStore } from "@/store/cart-store";
import { useUserStore } from "@/store/user/user-store";
import { LogoutButton } from "../auth/LogoutButton";
import { ThemeToggle } from "../theme/ThemeToggle";

export default function Navbar() {
  const itemsInCart = useCartStore((state) => state.getTotalItems());
  const refreshUser = useUserStore((state) => state.refreshUser);
  const user = useUserStore((state) => state.user);

  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userSubmenuOpen, setUserSubmenuOpen] = useState(false);
  const [desktopUserDropdownOpen, setDesktopUserDropdownOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    setDesktopUserDropdownOpen(false);
  }, [user]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setUserSubmenuOpen(false);
  };

  const closeDesktopDropdown = () => {
    setDesktopUserDropdownOpen(false);
  };

  return (
    <nav className="h-16 px-4 md:px-10 py-2 bg-base-dark text-white flex items-center justify-between relative w-full shadow-xl z-50">
      {/* logo */}
      <Link href="/" className="text-primary-blue font-bold text-xl z-20 hover:text-secondary-blue transition-colors">
        HelpMe
      </Link>

      {/* desktop links */}
      <ul className="hidden md:flex items-center gap-6 lg:gap-10">
        {user?.role === "ADMIN" && (
          <li>
            <Link href="/admin" className="text-white hover:text-primary-blue transition-colors">
              Admin
            </Link>
          </li>
        )}

        {user && (
          <li>
            <Link href="/profile" className="text-white hover:text-primary-blue transition-colors">
              Perfiles
            </Link>
          </li>
        )}

        {!user && (
          <li>
            <Link href="/login" className="text-white hover:text-primary-blue transition-colors">
              Login
            </Link>
          </li>
        )}
        
        <li className="hidden lg:block">
          <ThemeToggle /> 
        </li>

        <li>
          <Link
            href="/cart"
            className="relative text-white hover:text-primary-blue transition-colors"
          >
            <FaCartShopping size={20} />
            {mounted && itemsInCart > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-green text-xs font-bold rounded-full px-1.5 text-black">
                {itemsInCart}
              </span>
            )}
          </Link>
        </li>

        {mounted && user && (
          <li className="relative">
            <button
              onClick={() =>
                setDesktopUserDropdownOpen(!desktopUserDropdownOpen)
              }
              className="flex items-center gap-1 text-white hover:text-primary-blue transition-colors"
            >
              <span>{user.firstName}</span>
              <svg
                className={\`w-4 h-4 transition-transform duration-200 \${
                  desktopUserDropdownOpen ? "rotate-180" : ""
                }\`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Desktop Dropdown Menu */}
            {desktopUserDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-100"
                  onClick={closeDesktopDropdown}
                />

                {/* Dropdown Content */}
                {/* Usa card-bg para el dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-card-bg rounded-md shadow-lg border border-gray-700 z-20">
                  <ul className="py-2">
                    <li>
                      <Link
                        href="/user/orders"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Orders
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/user/suscriptions"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Suscripciones
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/user/edit"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Edit User
                      </Link>
                    </li>
                    <li className="ml-4">
                      <LogoutButton />
                    </li>
                  </ul>
                </div>
              </>
            )}
          </li>
        )}
      </ul>

      {/* mobile hamburger */}
      <div className="flex items-center md:hidden gap-3">
        {mounted && <ThemeToggle />}
        <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white z-20 p-2"
            aria-label="Toggle mobile menu"
        >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* slide-in mobile menu */}
      <aside
        className={\`
          fixed top-16 right-0 h-[calc(100vh-4rem)] w-64 bg-base-dark z-20 md:hidden
          transition-transform duration-300 ease-in-out
          \${mobileOpen ? "translate-x-0" : "translate-x-full"}
        \`}
      >
        <ul className="flex flex-col p-6 space-y-6">
          <li>
            <Link
              href="/cart"
              className="flex items-center gap-3 text-white hover:text-primary-blue"
              onClick={() => setMobileOpen(false)}
            >
              <FaCartShopping size={20} />
              Cart
              {mounted && itemsInCart > 0 && (
                <span className="bg-accent-green text-xs font-bold rounded-full px-1.5 text-black">
                  {itemsInCart}
                </span>
              )}
            </Link>
          </li>

          {mounted && user && (
            <li>
              <button
                onClick={() => setUserSubmenuOpen(!userSubmenuOpen)}
                className="flex items-center justify-between w-full text-white hover:text-primary-blue transition-colors"
              >
                <span>{user.firstName}</span>
                <svg
                  className={\`w-4 h-4 transition-transform duration-200 \${
                    userSubmenuOpen ? "rotate-180" : ""
                  }\`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Submenu */}
              <div
                className={\`overflow-hidden transition-all duration-300 ease-in-out \${
                  userSubmenuOpen ? "max-h-56 opacity-100" : "max-h-0 opacity-0"
                }\`}
              >
                <ul className="mt-2 ml-4 space-y-2">
                  <li>
                    <Link
                      href="/user/orders"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/user/suscriptions"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Suscripciones
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/user/edit"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Edit User
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          )}

          {user?.role === "ADMIN" && (
            <li>
              <Link
                href="/admin"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Admin
              </Link>
            </li>
          )}

          {user && (
            <li>
              <Link
                href="/profile"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Perfiles
              </Link>
            </li>
          )}

          {!user && (
            <li>
              <Link
                href="/login"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
            </li>
          )}

          {mounted && user && (
            <li onClick={() => setMobileOpen(false)}>
              <LogoutButton />
            </li>
          )}
        </ul>
      </aside>
    </nav>
  );
}
EOF

echo "-> 12. Unificando estilos de formularios (Ejemplo: LoginForm.tsx)"
cat <<EOF > 'src/components/auth/LoginForm.tsx'
"use client";

import React, { useState, useTransition } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Link from "next/link";

import Button from "../button/Button";
import { loginAction } from "@/actions/login-action";
import { loginSchema, LoginType } from "@/lib/zod";
import { useRouter } from "next/navigation";

import { useUserStore } from "@/store/user/user-store";

export const LoginForm = ({ returnUrl }: { returnUrl: string }) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);

  const form = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginType) {
    setError(null);

    startTransition(async () => {
      const result = await loginAction(values);

      if (result?.error) {
        setError(result.error || "An unexpected error occurred.");
        form.reset();
        return;
      }
      if (result?.success && result.data?.user) {
        const user = {
          id: result.data.user.id,
          role: result.data.user.role,
          email: result.data.user.email,
          firstName: result.data.user.firstName,
          lastName: result.data.user.lastName,
        };

        setUser(user); // ✅ Guardamos el usuario en Zustand

        router.refresh();
        router.push(returnUrl);
      }
      form.reset();
    });
  }

  // Estilos de formulario modernizados: Usan card-bg y foreground
  const inputClass = "my-2 block w-full p-3 rounded-lg shadow-sm border border-gray-300 dark:border-gray-700 bg-card-bg text-foreground placeholder-gray-500 focus:ring-primary-blue focus:border-primary-blue sm:text-sm";
  const containerClass = "w-full border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-md mx-auto bg-card-bg text-foreground";


  return (
    <div className={containerClass}>
      <h1 className="text-2xl font-bold text-center mb-5 text-primary-blue dark:text-sky-400">Iniciar Sesión</h1>

      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="block text-sm font-medium text-foreground">Email</label>
          <input
            type="email"
            placeholder="user@gmail.com"
            spellCheck={false}
            {...form.register("email")}
            className={inputClass}
          />
          {form.formState.errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground">Contraseña</label>
          <input
            type="password"
            placeholder="********"
            {...form.register("password")}
            className={inputClass}
          />
          {form.formState.errors.password && (
            <p className="mt-2 text-sm text-red-600">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        <div>
          {error && (
            <p className="text-center p-2 rounded border border-red-600 text-red-600">
              {error}
            </p>
          )}
        </div>

        <Button
          type="submit"
          title="Login"
          variant="primary"
          size="full"
          disabled={isPending}
          className="mt-5"
        />
      </form>

      <div className="w-full flex flex-col justify-center items-center gap-3 text-sm mt-5 text-gray-500 dark:text-gray-400 sm:flex-row">
        <Link className="hover:text-primary-blue transition-colors" href={"/register"}>
          No estás registrado?
        </Link>
        <Link className="hover:text-primary-blue transition-colors" href={"/forgoten-password"}>
          Olvidaste la contraseña?
        </Link>
      </div>
    </div>
  );
};
EOF

echo "-> 13. Aplicando estilos modernizados a un formulario interno (CreateProfileForm)"
cat <<EOF > 'src/components/profile/create-profile-form.tsx'
"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Button from "../button/Button";
import { createProfile } from "@/actions/profile-action";
import {
  createProfileSchema,
  CreateProfileType,
  DocumentType,
  Gender,
} from "@/lib/zod";
import { convertToISO } from "@/lib/helpers";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

export const CreateProfileForm = () => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  const form = useForm<CreateProfileType>({
    resolver: zodResolver(createProfileSchema),
    defaultValues: {
      firstName: undefined,
      lastName: undefined,
      dateOfBirth: undefined,
      gender: undefined,
      documentType: undefined,
      documentNumber: undefined,
      insuranceProvider: "",
      insuranceNumber: "",
      code: undefined,
      password: undefined,
      file: undefined,
    },
  });

  const onSubmit = async (values: CreateProfileType) => {
    setIsPending(true);
    setError(null);

    values.dateOfBirth = await convertToISO(values.dateOfBirth);
    const formData = new FormData();
    if (values.file) {
      formData.append("file", values.file as File);
    }

    formData.append("firstName", values.firstName);
    formData.append("lastName", values.lastName);
    formData.append("dateOfBirth", values.dateOfBirth);
    formData.append("gender", values.gender);
    formData.append("documentType", values.documentType);
    formData.append("documentNumber", values.documentNumber);
    formData.append("insuranceProvider", values.insuranceProvider || "");
    formData.append("insuranceNumber", values.insuranceNumber || "");
    formData.append("code", values.code);
    formData.append("password", values.password);

    const response = await createProfile(formData);

    if (response.error) {
      setError(response.error);
      setIsPending(false);
    } else {
      setMessage("Perfil creado exitosamente");
      setIsPending(false);
      setTimeout(() => {
        router.replace("/profile");
      }, 3000);
    }
  };

  // Estilos uniformes para inputs y selects
  const inputStyle = "mt-1 block w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm bg-card-bg text-foreground placeholder-gray-500";
  const selectStyle = "mt-1 block w-full p-3 border border-gray-300 dark:border-gray-700 bg-card-bg text-foreground rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm";

  return (
    // Contenedor principal usa card-bg
    <div className="w-full lg:border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-[400px] lg:max-w-[800px] mx-auto bg-card-bg text-foreground my-8">
      <h1 className="text-2xl font-bold text-center mb-5 text-primary-blue dark:text-sky-400">Crear Perfil</h1>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 ">
          <div>
            <label className="mt-3 block text-sm font-medium">Nombre</label>
            <input
              type="text"
              placeholder="Juan"
              {...form.register("firstName")}
              className={inputStyle}
            />
            {form.formState.errors.firstName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.firstName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Apellido</label>
            <input
              type="text"
              placeholder="Pérez"
              {...form.register("lastName")}
              className={inputStyle}
            />
            {form.formState.errors.lastName && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.lastName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Fecha de Nacimiento
            </label>
            <input
              type="date"
              {...form.register("dateOfBirth")}
              // Asegurar que el input[type="date"] también use card-bg y foreground
              className={inputStyle}
            />
            {form.formState.errors.dateOfBirth && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.dateOfBirth?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">Género</label>
            <select
              {...form.register("gender")}
              className={selectStyle}
            >
              <option value="">Seleccione un género</option>
              <option value={Gender.FEMENINO}>Femenino</option>
              <option value={Gender.MASCULINO}>Masculino</option>
              <option value={Gender.OTRO}>Otro</option>
            </select>
            {form.formState.errors.gender && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.gender?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Tipo de Documento
            </label>
            <select
              {...form.register("documentType")}
              className={selectStyle}
            >
              <option value="">Seleccione un tipo de documento</option>
              <option value={DocumentType.DNI}>DNI</option>
              <option value={DocumentType.CI}>Cédula de identidad</option>
              <option value={DocumentType.PASSPORT}>Pasaporte</option>
              <option value={DocumentType.LC}>Libreta Cívica</option>
              <option value={DocumentType.LE}>Libreta de Enrolamiento</option>
            </select>
            {form.formState.errors.documentType && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.documentType?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Número de Documento
            </label>
            <input
              type="text"
              placeholder="12345678"
              {...form.register("documentNumber")}
              className={inputStyle}
            />
            {form.formState.errors.documentNumber && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.documentNumber?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Proveedor de Seguro (opcional)
            </label>
            <input
              type="text"
              placeholder="Nombre del proveedor"
              {...form.register("insuranceProvider")}
              className={inputStyle}
            />
          </div>
          <div>
            <label className="mt-3 block text-sm font-medium">
              Número de Seguro (opcional)
            </label>
            <input
              type="text"
              placeholder="Número de seguro"
              {...form.register("insuranceNumber")}
              className={inputStyle}
            />
          </div>
          <div>
            <label className="mt-3 block text-sm font-medium">
              Código (QR)
            </label>
            <input
              type="text"
              placeholder="Código único"
              {...form.register("code")}
              className={inputStyle}
            />
            {form.formState.errors.code && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.code?.message}
              </p>
            )}
          </div>

          <div>
            <label className="mt-3 block text-sm font-medium">
              Password (se utiliza para proteger datos sensibles)
            </label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="*******"
                {...form.register("password")}
                className={inputStyle}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                // Usar colores temáticos para el icono de contraseña
                className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500 dark:text-gray-400 hover:text-primary-blue focus:outline-none"
              >
                {show ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {form.formState.errors.password && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.password?.message}
              </p>
            )}
          </div>
          <div className="lg:col-span-2">
            <label className="mt-3 block text-sm font-medium">
              Imagen de perfil (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  form.setValue("file", file); // Guarda el file en el formulario
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewUrl(previewUrl); // Muestra la preview
                }
              }}
              className={inputStyle}
            />
            {previewUrl && (
              <Image
                width={100}
                height={100}
                src={previewUrl}
                alt="Vista previa de la imagen"
                className="mt-3 w-32 h-32 object-cover rounded-full mx-auto border-4 border-primary-blue dark:border-sky-400 shadow-md"
              />
            )}
            {form.formState.errors.file && (
              <p className="mt-2 text-sm text-red-600">
                {form.formState.errors.file.message as string}
              </p>
            )}
          </div>
          <div className="flex justify-around items-center gap-5 mt-5 lg:col-span-2">
            <Button
              title="Cancelar"
              variant="secondary"
              size="md"
              onClick={() => router.push(`/profile`)}
              className="w-full"
            />
            <Button
              type="submit"
              title={isPending ? "Creando perfil..." : "Crear Perfil"}
              variant="primary"
              size="md"
              disabled={isPending}
              className="w-full"
            />
          </div>
        </div>
      </form>

      <div className="w-full">
        {error && (
          <p className=" mt-5 text-center p-2 rounded border border-red-600 text-red-600 bg-red-100 dark:bg-red-900/50">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-5 text-center p-2 rounded border border-accent-green text-accent-green bg-green-100 dark:bg-green-900/50">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};
EOF

echo "-> 14. Estilizando src/components/button/Button.tsx"
cat <<EOF > 'src/components/button/Button.tsx'
import Link from "next/link";
import React, { CSSProperties, MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  title?: string;
  href?: string; // Optional if it's a submit button
  variant?:
    | "success"
    | "danger"
    | "warn"
    | "primary"
    | "secondary"
    | "disabled"
    | "transparent"; // Añadido transparent para el selector de cantidad
  size?: "xs" | "sm" | "md" | "lg" | "full";
  type?: "button" | "submit"; // Button type (submit or button)
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean; // Optional action
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  target?: string; // Optional for links
  rel?: string; // Optional for links
  // Additional props can be added as needed
}

// Colores basados en las variables CSS y el tema de salud
const variantClasses = {
  success: "bg-accent-green hover:bg-green-600",
  danger: "bg-red-600 hover:bg-red-700",
  warn: "bg-yellow-600 hover:bg-yellow-700",
  primary: "bg-primary-blue hover:bg-sky-600",
  secondary: "bg-secondary-blue hover:bg-cyan-600",
  disabled: "cursor-not-allowed bg-gray-500 text-white opacity-60 hover:bg-gray-500",
  transparent: "bg-transparent text-foreground hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-400 dark:border-gray-600"
};

const sizeClasses = {
  xs: "py-1 px-1 text-sm",
  sm: "py-1 px-2 text-sm",
  md: "py-2 px-4 text-md",
  lg: "py-3 px-6 text-lg",
  full: "w-full py-2 px-4",
};

const Button: React.FC<ButtonProps> = ({
  title,
  href,
  target, // Optional for links
  rel, // Optional for links
  variant = "primary",
  size = "md",
  type = "button", // Default to "button"
  onClick,
  disabled = false,
  children,
  className = "",
  style,
}) => {
  const baseClasses = "text-white rounded my-3 transition-all duration-200 ease-in-out flex items-center justify-center gap-2";
  const variantClass = variantClasses[variant] || "";
  const sizeClass = sizeClasses[size] || "";

  const finalVariantClass = disabled ? variantClasses.disabled : variantClass;
  
  // Cambiar el color del texto solo si no es un botón de color sólido (usamos transparent)
  const textColorClass = (variant === "transparent" || disabled) ? "text-foreground" : "text-white";

  const content = children || title;

  // Ajustar el color del texto para el estado disabled para que sea legible
  const finalTextColorClass = disabled ? "text-gray-200 dark:text-gray-300" : textColorClass;

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={\`\${sizeClass} \${finalVariantClass} \${baseClasses} \${className} \${finalTextColorClass}\`} style={style} aria-disabled={disabled} onClick={disabled ? (e) => e.preventDefault() : onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={\`\${baseClasses} \${finalVariantClass} \${sizeClass} \${className} \${finalTextColorClass}\`}
      onClick={!disabled ? onClick : undefined} // Prevent click if disabled
      disabled={disabled}
      style={style}
      title={title}
      aria-disabled={disabled} // Accessibility improvement
    >
      {content}
    </button>
  );
};

export default Button;
EOF

echo "-> 15. Estilizando src/components/button/whatsapp-button.tsx"
cat <<EOF > 'src/components/button/whatsapp-button.tsx'
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsappButtonProps {
  phone: string;
  message: string;
}

const WhatsappButton: React.FC<WhatsappButtonProps> = ({ phone, message }) => {
  const encodedMessage = encodeURIComponent(message);
  return (
    <a
      href={\`https://wa.me/\${phone}?text=\${encodedMessage}\`}
      target="_blank"
      rel="noopener noreferrer"
      className={\`text-white font-bold rounded my-3 bg-accent-green hover:bg-green-700 py-3 px-6 text-lg w-full flex items-center justify-center gap-2 transition-colors duration-200 shadow-md hover:shadow-lg\`}
      style={{ width: "100%" }}
      title="Enviar mensaje por WhatsApp"
    >
      <FaWhatsapp size={28} />
      <span>Whatsapp</span>
    </a>
  );
};

export default WhatsappButton;
EOF

echo "-> 16. Estilizando src/components/button/phone-button.tsx"
cat <<EOF > 'src/components/button/phone-button.tsx'
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

interface PhoneButtonProps {
  phone: string;
}

const PhoneButton: React.FC<PhoneButtonProps> = ({ phone }) => {
  return (
    <a
      href={\`tel:\${phone}\`}
      target="_blank"
      rel="noopener noreferrer"
      className={\`text-white font-bold rounded my-3 bg-secondary-blue hover:bg-cyan-700 py-3 px-6 text-lg w-full flex items-center justify-center gap-2 transition-colors duration-200 shadow-md hover:shadow-lg\`}
      style={{ width: "100%" }}
      title="Llamar por teléfono"
    >
      <div className="flex items-center gap-2">
        <FaPhoneAlt size={24} /> <span>Teléfono</span>
      </div>
    </a>
  );
};

export default PhoneButton;
EOF

echo "-> 17. Estilizando src/components/profile/profile-component.tsx (Página pública principal)"
cat <<EOF > 'src/components/profile/profile-component.tsx'
"use client";

import { useState } from "react";
import WhatsappButton from "../button/whatsapp-button";
import PhoneButton from "../button/phone-button";
import Button from "../button/Button";
import Image from "next/image";
import { capitalizeFirstLetter } from "@/lib/utils";

interface Profile {
  firstName: string;
  lastName: string;
  age: number;
  code: string;
  emergencyContacts: EmergencyContact[];
  image: string;
}

interface ProfileComponentProps {
  profile: Profile | null; // Allow profile to be null
  code: string;
}

type EmergencyContact = {
  id: string;
  contactName: string;
  areaCode: string;
  phoneNumber: string;
  relationship: string;
  primary: boolean;
};

const ProfileComponent: React.FC<ProfileComponentProps> = ({
  profile,
  code,
}) => {
  const [data] = useState(profile);
  const [phone, setPhone] = useState<string>(
    data && data.emergencyContacts && data.emergencyContacts.length > 0
      ? data.emergencyContacts[0].areaCode +
          data.emergencyContacts[0].phoneNumber
      : ""
  );

  const { firstName, lastName, age, emergencyContacts, image } = data || {}; // Default to empty object

  const message = \`Hola, me conecto con usted porque es contacto de emergencia de:  \${firstName} \${lastName}\`;

  return (
    <div className="bg-background text-foreground flex flex-col items-center justify-center min-h-screen w-full p-6 sm:p-10">
      <div className="max-w-md w-full bg-card-bg shadow-2xl rounded-xl p-6 sm:p-8 space-y-6 border border-gray-200 dark:border-gray-700">
        
        {/* Imagen del perfil */}
        <div className="flex justify-center">
            {image && (
                <Image
                    src={image}
                    alt="profile"
                    width={150}
                    height={150}
                    className="rounded-full border-4 border-primary-blue shadow-lg"
                    priority
                />
            )}
        </div>

        {/* Información Básica */}
        {firstName && lastName ? (
          <h1 className="text-center text-3xl font-extrabold text-primary-blue dark:text-sky-400">
            {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
          </h1>
        ) : null}
        <h3 className="text-center text-xl text-gray-600 dark:text-gray-300 font-semibold">{age} años</h3>
        
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 border-t pt-4">
          Por favor, selecciona un contacto para comunicarte de inmediato y avisar lo que acontece.
        </p>

        {/* Selector de Contacto de Emergencia */}
        <div className="flex justify-center">
          {emergencyContacts && emergencyContacts.length > 0 ? (
             <select
                className="w-full py-3 px-4 text-white font-semibold rounded-lg bg-primary-blue/90 hover:bg-primary-blue focus:outline-none focus:ring-2 focus:ring-sky-400 appearance-none transition-colors dark:bg-secondary-blue dark:hover:bg-cyan-600"
                name="phone"
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
              >
                {emergencyContacts.map(
                  (contact: EmergencyContact, index: number) => (
                    <option
                      key={contact.id}
                      value={\`\${contact.areaCode}\${contact.phoneNumber}\`}
                      className="bg-gray-700 text-white"
                    >
                      {contact.contactName} ({contact.relationship})
                    </option>
                  )
                )}
              </select>
          ) : (
             <p className="text-center text-red-500 font-medium">
                No hay contactos de emergencia registrados.
             </p>
          )}
        </div>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <WhatsappButton phone={phone} message={message} />
          <PhoneButton phone={phone} />
        </div>

        {/* Botón para Información Extendida (requiere PIN) */}
        <div className="pt-4">
            <Button
              title="Acceder a Datos Médicos (Requiere PIN)"
              variant="secondary"
              size="full"
              href={\`/helpme/\${code}/extended\`}
              className="text-white bg-secondary-blue hover:bg-cyan-700"
            />
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
EOF

echo "-> 18. Estilizando src/components/profile/token-form.tsx (Formulario de PIN)"
cat <<EOF > 'src/components/profile/token-form.tsx'
"use client";

// Se mantiene el contrato de interfaz
export interface ExtendedProfile {
  age: number;
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  dateOfBirth: Date;
  documentType: string;
  documentNumber: string;
  insuranceProvider: string;
  insuranceNumber: string;
  medicalHistory: MedicalHistory;
  medications: Medication[];
  referenceDoctors: ReferenceDoctor[];
  qrcode: {
    code: string;
    isBlocked: boolean;
    suscription: {
      status: string;
    };
  };
}

export interface MedicalHistory {
  allergies: string;
  bloodType: string;
  surgeries: string;
  medicalConditions: string;
}

export interface Medication {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
}

export interface ReferenceDoctor {
  id: string;
  doctorName: string;
  specialty: string;
  phoneNumber: string;
}

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "../button/Button";
//
import { extendedDataSchema, ExtendedDataType } from "@/lib/zod";
import { getExtendedProfileByCode } from "@/actions/profile-action";
import { useState } from "react";
import ProfileExtendedCard from "./ui/profile-extended-card";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { PiKeyReturn } from "react-icons/pi";


export const TokenForm = ({ code }: { code: string }) => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [profile, setProfile] = useState<ExtendedProfile | null>(null);
  const [show, setShow] = useState(false);

  const form = useForm<ExtendedDataType>({
    resolver: zodResolver(extendedDataSchema),
    defaultValues: {
      password: undefined,
    },
  });

  async function onSubmit(values: ExtendedDataType) {
    setError(null);
    setIsPending(true);

    const response = await getExtendedProfileByCode(code, values.password);
    if (response.error) {
      setError(response.error);
      setIsPending(false);
    }

    setProfile(response.data);
    setIsPending(false);

    form.reset();
  }
  
  // Usar card-bg y background universal
  const statusMessageClass = "text-center text-3xl font-bold p-10 bg-card-bg text-foreground rounded-xl shadow-xl";

  if (profile?.qrcode?.suscription?.status === "EXPIRED") {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen w-full p-5 bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile?.qrcode?.isBlocked) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen w-full p-5 bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto text-foreground bg-background min-h-screen">
      {!profile ? (
        <div className="flex justify-center items-center min-h-screen w-full p-5">
            {/* Contenedor principal usa card-bg */}
            <div className="w-full border border-gray-300 dark:border-gray-700 shadow-2xl rounded-xl p-6 sm:max-w-md mx-auto bg-card-bg text-foreground">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-center text-primary-blue dark:text-sky-400">
                        Acceso a Datos Médicos
                    </h1>
                    <Link href={\`/helpme/\${code}\`}>
                        <PiKeyReturn size={30} className="text-secondary-blue hover:text-primary-blue transition-colors"/>
                    </Link>
                </div>
              
              <p className="text-sm mb-4 text-center text-gray-600 dark:text-gray-300">
                  Ingresa el código PIN proporcionado por el contacto de emergencia para acceder a la información de salud.
              </p>

              <form onSubmit={form.handleSubmit(onSubmit)} className="">
                <div>
                  <div className="relative">
                    <input
                      type={show ? "text" : "password"}
                      placeholder="PIN de Seguridad"
                      {...form.register("password")}
                      className="mt-1 text-foreground block w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary-blue focus:border-primary-blue sm:text-sm bg-background dark:bg-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-500 dark:text-gray-400 hover:text-primary-blue transition-colors focus:outline-none"
                    >
                      {show ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {form.formState.errors.password && (
                    <p className="mt-2 text-sm text-red-600">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  {error && (
                    <p className="text-center p-2 mt-5 rounded border border-red-600 text-red-600">
                      {error}
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center gap-5 mt-5">
                  <Button
                    type="button"
                    title="Volver"
                    variant="secondary"
                    size="md"
                    href={\`/helpme/\${code}\`}
                    className="w-1/2"
                  />
                  <Button
                    type="submit"
                    title="Ver Datos"
                    variant="primary"
                    size="md"
                    disabled={isPending}
                    className="w-1/2"
                  />
                </div>
              </form>
            </div>
        </div>
      ) : (
        <div className="w-full my-5">
          <ProfileExtendedCard key={profile.id} profile={profile} code={code} />
        </div>
      )}
    </div>
  );
};
EOF

echo "-> 19. Estilizando src/components/profile/ui/profile-extended-card.tsx (Tarjeta extendida de datos médicos)"
cat <<EOF > 'src/components/profile/ui/profile-extended-card.tsx'
import React from "react";
import { ExtendedProfile } from "../token-form";
import { PiKeyReturn } from "react-icons/pi";
import Link from "next/link";
import { capitalizeFirstLetter, capitalizeFirstLetterOfEachWord } from "@/lib/utils";

const ProfileExtendedCard = ({
  profile,
  code,
}: {
  profile: ExtendedProfile;
  code: string;
}) => {
  // Validate profile properties
  const {
    firstName = "N/A",
    lastName = "N/A",
    age = "N/A",
    gender = "N/A",
    documentType = "N/A",
    documentNumber = "N/A",
    insuranceProvider = "N/A",
    insuranceNumber = "N/A",
    medicalHistory,
    medications,
    referenceDoctors,
  } = profile;

  // Estilos de texto y contenedor actualizados
  const infoRowClass = "flex justify-between items-start py-2 border-b border-gray-200 dark:border-gray-700";
  const labelClass = "font-semibold text-gray-500 dark:text-gray-400 min-w-[120px]";
  const valueClass = "text-right font-bold text-foreground";
  const cardContainerClass = "bg-card-bg shadow-2xl rounded-xl p-6 sm:p-8 space-y-6";

  return (
    <div className="container mx-auto min-h-screen p-5 sm:p-10 bg-background">
      
      {/* Botón de retorno al inicio del contenido, ya que el Navbar está oculto */}
      <Link href={\`/helpme/\${code}\`} className="inline-flex items-center text-primary-blue hover:text-secondary-blue transition-colors mb-6">
        <PiKeyReturn size={30} />
        <span className="ml-2 font-medium">Volver a Contactos</span>
      </Link>
      
      <div className={\`\${cardContainerClass} max-w-4xl mx-auto border border-gray-200 dark:border-gray-700\`}>
        <h1 className="text-3xl font-extrabold text-center text-primary-blue dark:text-sky-400">
          Perfil Médico de {capitalizeFirstLetter(firstName)} {capitalizeFirstLetter(lastName)}
        </h1>

        {/* Sección de Datos Personales */}
        <div className="space-y-2 border border-gray-300 dark:border-gray-700 p-4 rounded-lg bg-background dark:bg-gray-700/50">
          <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2 mb-4">
            Datos Personales
          </h2>
          
          <div className={infoRowClass}>
            <span className={labelClass}>Edad:</span>
            <span className={valueClass}>{age} años</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Género:</span>
            <span className={valueClass}>{gender}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Documento:</span>
            <span className={valueClass}>{documentType}: {documentNumber}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Aseguradora:</span>
            <span className={valueClass}>{capitalizeFirstLetterOfEachWord(insuranceProvider)}</span>
          </div>

          <div className={infoRowClass}>
            <span className={labelClass}>Nº Seguro:</span>
            <span className={valueClass}>{insuranceNumber}</span>
          </div>
        </div>

        {/* Sección de Datos de Salud Básicos */}
        {medicalHistory && (
          <div className="pt-6 space-y-3 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2 mb-4">
              Historial Médico Básico
            </h2>
            
            <div className={infoRowClass}>
              <span className={labelClass}>Grupo Sanguíneo:</span>
              <span className={valueClass}>{medicalHistory.bloodType || "No especificado"}</span>
            </div>
            
            <div className="flex flex-col py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Alergias:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.allergies || "No especificado"}
              </p>
            </div>
            
            <div className="flex flex-col py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Cirugías:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.surgeries || "No especificado"}
              </p>
            </div>
            
            <div className="flex flex-col pt-2">
              <span className="font-semibold text-gray-500 dark:text-gray-400 mb-1">Patologías / Condiciones:</span>
              <p className="text-foreground pt-1 text-justify">
                {medicalHistory.medicalConditions || "No especificado"}
              </p>
            </div>
          </div>
        )}

        {/* Sección de Medicamentos */}
        {medications && medications.length > 0 && (
          <div className="pt-6 space-y-4 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2">
              Medicación Actual
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {medications.map((medication) => (
                <div key={medication.id} className="p-4 rounded-lg border border-primary-blue/50 dark:border-secondary-blue/50 bg-background dark:bg-gray-700/50 shadow-md">
                  <p className="font-extrabold text-primary-blue dark:text-sky-400 mb-2 text-lg border-b border-gray-300 dark:border-gray-600 pb-1">
                    {capitalizeFirstLetter(medication.medicationName)}
                  </p>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Dosis:</span>
                    <span className="font-medium text-foreground">{medication.dosage}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Frecuencia:</span>
                    <span className="font-medium text-foreground">{medication.frequency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sección de Médicos de Referencia */}
        {referenceDoctors && referenceDoctors.length > 0 && (
          <div className="pt-6 space-y-4 border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-xl font-bold text-secondary-blue dark:text-cyan-500 border-b pb-2">
              Médicos de Referencia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {referenceDoctors.map((doctor) => (
                <div key={doctor.id} className="p-4 rounded-lg border border-primary-blue/50 dark:border-secondary-blue/50 bg-background dark:bg-gray-700/50 shadow-md">
                  <p className="font-extrabold text-primary-blue dark:text-sky-400 mb-2 text-lg border-b border-gray-300 dark:border-gray-600 pb-1">
                    {capitalizeFirstLetterOfEachWord(doctor.doctorName)}
                  </p>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Especialidad:</span>
                    <span className="font-medium text-foreground">{capitalizeFirstLetterOfEachWord(doctor.specialty)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-500 dark:text-gray-400">Teléfono:</span>
                    <span className="font-medium text-foreground">{doctor.phoneNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileExtendedCard;
EOF

echo "-> 20. Estilizando src/app/(public)/helpme/[code]/page.tsx (Fondo)"
cat <<EOF > 'src/app/(public)/helpme/[code]/page.tsx'
import { getProfileByCode } from "@/actions/profile-action";
import GeolocationHandler from "@/components/escaneos/GeolocationHandler";
import ProfileComponent from "@/components/profile/profile-component";

const Page = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;

  const profile = await getProfileByCode(code);
  
  // Se usa card-bg para la tarjeta de mensaje de estado
  const statusMessageClass = "text-center text-3xl font-bold p-10 bg-card-bg text-foreground rounded-xl shadow-xl";

  if (profile.error) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          No se encontró el perfil
        </h3>
      </div>
    );
  }

  if (profile.status.status === "EXPIRED") {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil tiene la suscripción expirada
        </h3>
      </div>
    );
  }

  if (profile.qrcode.isBlocked) {
    return (
      <div className="container mx-auto flex flex-col justify-center items-center w-screen min-h-screen bg-background text-foreground">
        <h3 className={statusMessageClass}>
          Este perfil está bloqueado por falta de pago
        </h3>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-screen bg-background text-foreground">
      <GeolocationHandler profileId={profile.id} />
      <ProfileComponent profile={profile} code={code} />
    </div>
  );
};

export default Page;
EOF


echo "-> 21. Modificando src/app/(public)/helpme/[code]/extended/page.tsx (Fondo)"
cat <<EOF > 'src/app/(public)/helpme/[code]/extended/page.tsx'
"use client";

import { TokenForm } from "@/components/profile/token-form";

import { useParams } from "next/navigation";
import React from "react";

const ProfileExtended = () => {
  const { code } = useParams();
  return (
    <div className="flex flex-col justify-center items-center bg-background text-foreground w-full min-h-screen p-5">
      <TokenForm code={code!.toString()} />
    </div>
  );
};

export default ProfileExtended;
EOF

echo "-> 22. Actualizando src/components/footer/Footer.tsx (Estilos)"
cat <<EOF > 'src/components/footer/Footer.tsx'
import Link from "next/link";
import React from "react";

export const Footer = () => {
  return (
    <div className="flex bg-base-dark text-gray-400 py-4 gap-5 justify-center items-center text-xs w-full border-t border-gray-700">
      <Link href="/" className="hover:text-primary-blue transition-colors">
        <span className={\`antialiased font-bold text-primary-blue dark:text-sky-400\`} style={{ fontSize: "0.85rem" }}>HelpMe </span>
        <span className="ml-1 text-white dark:text-gray-300">
          &#169; Todos los derechos reservados
        </span>
      </Link>
    </div>
  );
};
EOF

echo "==============================================="
echo "✅ ¡Script de estilos generado y corregido! 🎉"
echo "==============================================="
echo "Instrucciones finales:"
echo "1. Ejecuta 'bash aplicar_estilos.sh' en el directorio raíz del proyecto."
echo "2. Reinicia tu servidor de desarrollo (npm run dev)."
echo "3. Revisa la Home Page y las páginas internas (/admin, /profile) para ver el nuevo diseño."
