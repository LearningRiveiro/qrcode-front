"use client";

import Link from "next/link";
import Button from "../button/Button";
import { logout } from "@/actions/logout-action";

const NavBar = () => {
  return (
    <nav className="flex flex-row justify-end items-center w-full px-10 h-16 border-b border-slate-700">
      <Link className="mr-10" href="/admin">
        Admin
      </Link>
      <Link className="mr-10" href="/profile">
        Perfiles
      </Link>
      <Link className="mr-10" href="/helpme/R8J7S6X914TDCCY">
        Código
      </Link>
      <Link className="mr-10" href="/login">
        Login
      </Link>
      <Button title="Logout" type="button" onClick={logout} />
    </nav>
  );
};

export default NavBar;
