import type { Metadata } from "next";

import "./globals.css";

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
        <main>{children}</main>
      </body>
    </html>
  );
}
