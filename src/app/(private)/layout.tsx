import NavBar from "@/components/navbar/navbar";
import React from "react";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <NavBar />

      <div className="flex flex-col min-h-[calc(100vh-64px)] min-w-screen justify-start items-center">
        {children}
      </div>
    </div>
  );
};

export default PrivateLayout;
