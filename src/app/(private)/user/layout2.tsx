"use client";
import React from "react";
import Link from "next/link";
import { useUserStore } from "@/store/user/user-store";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  const user = useUserStore((state) => state.user);

  return (
    <div className="flex w-screen h-[calc(100vh-64px)]">
      <aside className="w-[200px] bg-slate-700 text-white p-4 )">
        {/* <h2 className="text-lg font-bold">Admin Menu</h2> */}
        <ul>
          <li>
            <Link href={`/user/${user?.id}`} className="block py-2">
              User Home
            </Link>
          </li>
          <li>
            <Link href={`/user/edit`} className="block py-2">
              Editar
            </Link>
          </li>
          <li>
            <Link href="/user/orders" className="block py-2">
              Mis Órdenes
            </Link>
          </li>
        </ul>
      </aside>
      <main className="flex-1 overflow-auto p-4 ">{children}</main>
    </div>
  );
};

export default UserLayout;

// import Link from "next/link";
// import React, { useState } from "react";

// export default function ResponsiveSidebar({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const user = useUserStore((state) => state.user);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const toggleMenu = () => setMenuOpen(!menuOpen);

//   return (
//     <div className="flex min-h-screen">
//       {/* Botón hamburguesa: solo visible en móvil */}
//       <button
//         onClick={toggleMenu}
//         aria-label="Toggle menu"
//         className="md:hidden p-2 m-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 z-20 fixed top-4 left-4 bg-white shadow"
//       >
//         {/* Icono hamburguesa */}
//         <svg
//           className="h-6 w-6 text-gray-700"
//           xmlns="http://www.w3.org/2000/svg"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           {menuOpen ? (
//             // Icono X para cerrar
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M6 18L18 6M6 6l12 12"
//             />
//           ) : (
//             // Icono hamburguesa
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           )}
//         </svg>
//       </button>

//       {/* Aside menú */}
//       <aside
//         className={`
//           fixed top-0 left-0 h-full w-64 bg-gray-800 text-white p-6
//           transform transition-transform duration-300 ease-in-out
//           md:relative md:translate-x-0 md:flex-shrink-0
//           ${menuOpen ? "translate-x-0" : "-translate-x-full"}
//           z-10
//         `}
//       >
//         <nav>
//           <ul className="space-y-4">
//             <li>
//               <Link href={`/user/${user?.id}`} className="block py-2">
//                 User Home
//               </Link>
//             </li>
//             <li>
//               <Link href={`/user/edit`} className="block py-2">
//                 Editar
//               </Link>
//             </li>
//             <li>
//               <Link href="/user/orders" className="block py-2">
//                 Mis Órdenes
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Contenido principal */}
//       <main className="flex-1 overflow-auto p-4 ">{children}</main>

//       {/* Overlay para cerrar menú al hacer clic fuera (solo móvil y menú abierto) */}
//       {menuOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-5 md:hidden"
//           onClick={() => setMenuOpen(false)}
//         />
//       )}
//     </div>
//   );
// }
