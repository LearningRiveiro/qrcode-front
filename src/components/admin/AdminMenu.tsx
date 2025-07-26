// import Link from "next/link";
// import React from "react";

// export const AdminMenu = () => {
//   return (
//     <aside className="w-[200px] bg-slate-700 text-white p-4 )">
//       <ul>
//         <li>
//           <Link href="/admin" className="block py-2">
//             Admin Home
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/countries" className="block py-2">
//             Paises
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/users" className="block py-2">
//             Usuarios
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/companies" className="block py-2">
//             Instituciones
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/suscriptions" className="block py-2">
//             Suscripciones
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/plans" className="block py-2">
//             Planes
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/qrcode" className="block py-2">
//             QRs
//           </Link>
//         </li>
//         <li>
//           <Link href="/admin/products" className="block py-2">
//             Products
//           </Link>
//         </li>
//       </ul>
//     </aside>
//   );
// };

// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// export const AdminMenu = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   const closeSidebar = () => {
//     setIsSidebarOpen(false);
//   };

//   return (
//     <>
//       {/* Hamburger Button - Always visible */}
//       <button
//         onClick={toggleSidebar}
//         className="absolute top-4 left-4 z-50 bg-slate-700 text-white p-2 rounded-md shadow-lg hover:bg-slate-600 transition-colors"
//         aria-label="Toggle admin menu"
//       >
//         {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
//       </button>

//       {/* Overlay */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-30"
//           onClick={closeSidebar}
//         />
//       )}

//       {/* Sidebar - Always starts hidden, shows on toggle */}
//       <aside
//         className={`
//           fixed top-0 left-0 h-full w-[250px] bg-slate-700 text-white p-4 z-40
//           transform transition-transform duration-300 ease-in-out
//           ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
//         `}
//       >
//         {/* Header with close button */}
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-lg font-semibold">Admin Panel</h2>
//           <button
//             onClick={closeSidebar}
//             className="text-white hover:text-gray-300"
//             aria-label="Close menu"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Menu Items */}
//         <nav>
//           <ul className="space-y-2">
//             <li>
//               <Link
//                 href="/admin"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Admin Home
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/countries"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Paises
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/users"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Usuarios
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/companies"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Instituciones
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/suscriptions"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Suscripciones
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/plans"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Planes
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/qrcode"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 QRs
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/admin/products"
//                 className="block py-2 px-3 rounded hover:bg-slate-600 transition-colors"
//                 onClick={closeSidebar}
//               >
//                 Products
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </aside>
//     </>
//   );
// };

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
      {/* Hamburger Button - Always visible */}
      <button
        onClick={toggleSidebar}
        className="absolute top-4 left-4 z-50 bg-slate-700 text-white p-2 rounded-md shadow-lg hover:bg-slate-600 transition-colors"
        aria-label="Toggle admin menu"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar - Always starts hidden, shows on toggle */}
      <aside
        className={`
          absolute top-0 left-0 h-full w-[250px] bg-slate-700 text-white z-40
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header - Simple title without close button */}
        <div className="p-4 pt-6 border-b border-slate-600">
          <h2 className="text-lg font-semibold text-center align-middle">
            Admin Panel
          </h2>
        </div>

        {/* Menu Items */}
        <nav className="p-4">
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
