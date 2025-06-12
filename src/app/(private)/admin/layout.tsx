import React from "react";
import Link from "next/link";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex w-screen h-[calc(100vh-64px)]">
      <aside className="w-[200px] bg-slate-700 text-white p-4 )">
        {/* <h2 className="text-lg font-bold">Admin Menu</h2> */}
        <ul>
          <li>
            <Link href="/admin" className="block py-2">
              Admin Home
            </Link>
          </li>
          <li>
            <Link href="/admin/countries" className="block py-2">
              Paises
            </Link>
          </li>
          <li>
            <Link href="/admin/users" className="block py-2">
              Usuarios
            </Link>
          </li>
          <li>
            <Link href="/admin/companies" className="block py-2">
              Instituciones
            </Link>
          </li>
          <li>
            <Link href="/admin/suscriptions" className="block py-2">
              Suscripciones
            </Link>
          </li>
          <li>
            <Link href="/admin/plans" className="block py-2">
              Planes
            </Link>
          </li>
          <li>
            <Link href="/admin/qrcode" className="block py-2">
              QRs
            </Link>
          </li>
          <li>
            <Link href="/admin/products" className="block py-2">
              Products
            </Link>
          </li>
        </ul>
      </aside>
      <main className="flex-1 overflow-auto p-4 ">{children}</main>
    </div>
  );
};

export default AdminLayout;
