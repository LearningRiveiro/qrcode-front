import React from "react";

const UnauthorizedPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)]">
      <h1 className="text-4xl font-bold text-center text-white">
        No estás autorizado para acceder a esta página
      </h1>
    </div>
  );
};

export default UnauthorizedPage;
