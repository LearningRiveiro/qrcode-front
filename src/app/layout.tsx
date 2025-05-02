import type { Metadata } from "next";

import "./globals.css";
import { UserProvider } from "@/context/UserContext";

export const metadata: Metadata = {
  title: "HelpMe",
  description: "HelpMe app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="bg-slate-800 flex flex-col min-h-screen min-w-screen"
        suppressHydrationWarning={true}
      >
        <UserProvider>
          <main>{children}</main>
        </UserProvider>
      </body>
    </html>
  );
}
