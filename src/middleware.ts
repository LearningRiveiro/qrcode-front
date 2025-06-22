// import { NextRequest, NextResponse } from "next/server";
// import { getCookie } from "./lib/helpers";

// export async function middleware(request: NextRequest) {
//   const token = await getCookie("accessToken");

//   const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

//   if (!token) {
//     // return NextResponse.redirect(new URL("/unauthorized", request.url));
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   const response = await fetch(`${BACK_URL}/auth/me`, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       Cookie: `accessToken=${token}`,
//     },
//     credentials: "include",
//   });

//   const data = await response.json();

//   if (data.error || data.role !== "ADMIN") {
//     // return NextResponse.redirect(new URL("/unauthorized", request.url));
//     return NextResponse.redirect(new URL("/login", request.url));
//   }

//   return NextResponse.next();
// }

// // Solo aplica a rutas que empiezan con /admin
// export const config = {
//   matcher: ["/admin/:path*", "/checkout/:path*"],
// };

import { NextRequest, NextResponse } from "next/server";
import { getCookie } from "./lib/helpers";

export async function middleware(request: NextRequest) {
  const token = await getCookie("accessToken");

  const BACK_URL = process.env.NEXT_PUBLIC_BACK_URL;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const urlPath = request.nextUrl.pathname;

  const response = await fetch(`${BACK_URL}/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: `accessToken=${token}`,
    },
    credentials: "include",
  });

  const data = await response.json();

  // Si es ruta /admin, se necesita rol ADMIN
  if (urlPath.startsWith("/admin")) {
    if (data.error || data.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Si es ruta /checkout, solo se necesita estar logueado
  if (urlPath.startsWith("/checkout")) {
    if (data.error) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/checkout/:path*"],
};
