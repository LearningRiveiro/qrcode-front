import Link from "next/link";
import React from "react";

export const Footer = () => {
  return (
    <div className="flex bg-base-dark text-gray-400 py-4 gap-5 justify-center items-center text-xs w-full border-t border-gray-700">
      <Link href="/" className="hover:text-primary-blue transition-colors">
        <span className={`antialiased font-bold text-primary-blue dark:text-sky-400`} style={{ fontSize: "0.85rem" }}>HelpMe </span>
        <span className="ml-1 text-white dark:text-gray-300">
          &#169; Todos los derechos reservados
        </span>
      </Link>
    </div>
  );
};
