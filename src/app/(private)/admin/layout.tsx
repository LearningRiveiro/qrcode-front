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
