"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaCartShopping } from "react-icons/fa6";

import { useCartStore } from "@/store/cart-store";
import { useUserStore } from "@/store/user/user-store";
import { LogoutButton } from "../auth/LogoutButton";
import { ThemeToggle } from "../theme/ThemeToggle";

export default function Navbar() {
  const itemsInCart = useCartStore((state) => state.getTotalItems());
  const refreshUser = useUserStore((state) => state.refreshUser);
  const user = useUserStore((state) => state.user);

  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userSubmenuOpen, setUserSubmenuOpen] = useState(false);
  const [desktopUserDropdownOpen, setDesktopUserDropdownOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    setDesktopUserDropdownOpen(false);
  }, [user]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setUserSubmenuOpen(false);
  };

  const closeDesktopDropdown = () => {
    setDesktopUserDropdownOpen(false);
  };

  return (
    <nav className="h-16 px-4 md:px-10 py-2 bg-base-dark text-white flex items-center justify-between relative w-full shadow-xl z-50">
      {/* logo */}
      <Link href="/" className="text-primary-blue font-bold text-xl z-20 hover:text-secondary-blue transition-colors">
        HelpMe
      </Link>

      {/* desktop links */}
      <ul className="hidden md:flex items-center gap-6 lg:gap-10">
        {user?.role === "ADMIN" && (
          <li>
            <Link href="/admin" className="text-white hover:text-primary-blue transition-colors">
              Admin
            </Link>
          </li>
        )}

        {user && (
          <li>
            <Link href="/profile" className="text-white hover:text-primary-blue transition-colors">
              Perfiles
            </Link>
          </li>
        )}

        {!user && (
          <li>
            <Link href="/login" className="text-white hover:text-primary-blue transition-colors">
              Login
            </Link>
          </li>
        )}
        
        <li className="hidden lg:block">
          <ThemeToggle /> 
        </li>

        <li>
          <Link
            href="/cart"
            className="relative text-white hover:text-primary-blue transition-colors"
          >
            <FaCartShopping size={20} />
            {mounted && itemsInCart > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-green text-xs font-bold rounded-full px-1.5 text-black">
                {itemsInCart}
              </span>
            )}
          </Link>
        </li>

        {mounted && user && (
          <li className="relative">
            <button
              onClick={() =>
                setDesktopUserDropdownOpen(!desktopUserDropdownOpen)
              }
              className="flex items-center gap-1 text-white hover:text-primary-blue transition-colors"
            >
              <span>{user.firstName}</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  desktopUserDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Desktop Dropdown Menu */}
            {desktopUserDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-100"
                  onClick={closeDesktopDropdown}
                />

                {/* Dropdown Content */}
                {/* Usa card-bg para el dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-card-bg rounded-md shadow-lg border border-gray-700 z-20">
                  <ul className="py-2">
                    <li>
                      <Link
                        href="/user/orders"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Orders
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/user/suscriptions"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Suscripciones
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/user/edit"
                        className="block px-4 py-2 text-foreground hover:text-primary-blue hover:bg-background transition-colors"
                        onClick={closeDesktopDropdown}
                      >
                        Edit User
                      </Link>
                    </li>
                    <li className="ml-4">
                      <LogoutButton />
                    </li>
                  </ul>
                </div>
              </>
            )}
          </li>
        )}
      </ul>

      {/* mobile hamburger */}
      <div className="flex items-center md:hidden gap-3">
        {mounted && <ThemeToggle />}
        <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white z-20 p-2"
            aria-label="Toggle mobile menu"
        >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* slide-in mobile menu */}
      <aside
        className={`
          fixed top-16 right-0 h-[calc(100vh-4rem)] w-64 bg-base-dark z-20 md:hidden
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <ul className="flex flex-col p-6 space-y-6">
          <li>
            <Link
              href="/cart"
              className="flex items-center gap-3 text-white hover:text-primary-blue"
              onClick={() => setMobileOpen(false)}
            >
              <FaCartShopping size={20} />
              Cart
              {mounted && itemsInCart > 0 && (
                <span className="bg-accent-green text-xs font-bold rounded-full px-1.5 text-black">
                  {itemsInCart}
                </span>
              )}
            </Link>
          </li>

          {mounted && user && (
            <li>
              <button
                onClick={() => setUserSubmenuOpen(!userSubmenuOpen)}
                className="flex items-center justify-between w-full text-white hover:text-primary-blue transition-colors"
              >
                <span>{user.firstName}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    userSubmenuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Submenu */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  userSubmenuOpen ? "max-h-56 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="mt-2 ml-4 space-y-2">
                  <li>
                    <Link
                      href="/user/orders"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/user/suscriptions"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Suscripciones
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/user/edit"
                      className="block text-gray-300 hover:text-white transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      Edit User
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          )}

          {user?.role === "ADMIN" && (
            <li>
              <Link
                href="/admin"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Admin
              </Link>
            </li>
          )}

          {user && (
            <li>
              <Link
                href="/profile"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Perfiles
              </Link>
            </li>
          )}

          {!user && (
            <li>
              <Link
                href="/login"
                className="text-white hover:text-primary-blue"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
            </li>
          )}

          {mounted && user && (
            <li onClick={() => setMobileOpen(false)}>
              <LogoutButton />
            </li>
          )}
        </ul>
      </aside>
    </nav>
  );
}
