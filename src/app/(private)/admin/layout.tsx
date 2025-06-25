import React from "react";
import { AdminMenu } from "@/components/admin/AdminMenu";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex w-screen h-full bg-gray-800 relative ">
      {/* <aside className="w-[200px] bg-slate-700 text-white p-4 )">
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
      </aside> */}
      <AdminMenu />
      <main className="flex-1 overflow-auto p-4 lg:ml-0 ">
        <div className="pt-16 lg:pt-0">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
