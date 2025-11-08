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
              <Link href={`/user/${user?.id}`} className="block py-2 text-primary-blue dark:text-sky-400 hover:text-secondary-blue font-semibold transition-colors">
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
              <Link href={`/user/edit`} className="block py-2 hover:text-primary-blue transition-colors">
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
