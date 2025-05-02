"use client";

import Link from "next/link";
import Button from "../button/Button";
import { logout } from "@/actions/logout-action";
import { useUser } from "@/context/UserContext";

const NavBar = () => {
  const { user, refreshUser } = useUser();

  const handleLogout = async () => {
    await logout();
    await refreshUser(); // 🔄 actualiza el contexto tras logout
  };

  return (
    <nav className="flex flex-row justify-end items-center w-full px-10 h-16 border-b border-slate-700">
      {user?.role === "ADMIN" && (
        <Link className="mr-10" href="/admin">
          Admin
        </Link>
      )}
      {user && (
        <Link className="mr-10" href="/profile">
          Perfiles
        </Link>
      )}
      <Link className="mr-10" href="/helpme/DQ3AM9XKG6GTN81">
        Código
      </Link>
      {!user && (
        <Link className="mr-10" href="/login">
          Login
        </Link>
      )}
      {user && <Button title="Logout" type="button" onClick={handleLogout} />}
    </nav>
  );
};

export default NavBar;
