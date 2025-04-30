import React from "react";
import Link from "next/link";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex w-screen">
      <aside className="w-1/8 bg-slate-600 text-white p-4 h-screen ">
        {/* <h2 className="text-lg font-bold">Admin Menu</h2> */}
        <ul>
          <li>
            <Link href="/admin" className="block py-2">
              Admin Home
            </Link>
          </li>
          <li>
            <Link href="/admin/countries" className="block py-2">
              Countries
            </Link>
          </li>
          <li>
            <Link href="/admin/users" className="block py-2">
              Users
            </Link>
          </li>
          <li>
            <Link href="/admin/companies" className="block py-2">
              Companies
            </Link>
          </li>
          <li>
            <Link href="/admin/qrcode" className="block py-2">
              QRs
            </Link>
          </li>
        </ul>
      </aside>
      <main className="w-7/8 p-4">{children}</main>
    </div>
  );
};

export default AdminLayout;
