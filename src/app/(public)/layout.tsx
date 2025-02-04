import React from "react";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-slate-800 flex flex-col min-h-screen min-w-screen">
      {children}
    </div>
  );
};

export default PublicLayout;
