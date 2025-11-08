"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const NO_NAVBAR_ROUTES = ["/helpme/"];

const ConditionalNavbar = () => {
  const pathname = usePathname();

  const isPublicHelpRoute = NO_NAVBAR_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isPublicHelpRoute) {
    return null;
  }

  return <Navbar />;
};

export default ConditionalNavbar;
