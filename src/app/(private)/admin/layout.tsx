import React from "react";
import { AdminMenu } from "@/components/admin/AdminMenu";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col w-screen h-full bg-gray-800 relative ">
      <AdminMenu />
      <main className=" ">
        <div className="pt-16 lg:pt-0">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
