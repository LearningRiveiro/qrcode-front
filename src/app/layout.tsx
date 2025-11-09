import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer/Footer";
import ConditionalNavbar from "@/components/navbar/ConditionalNavbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HelpMe - Tu perfil de seguridad",
  description: "Acceso rápido a información vital en emergencias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <div className="grid grid-rows-[auto_1fr_auto] min-h-screen w-full">
          <ConditionalNavbar />
          <main className="w-full min-h-[calc(100vh-130px)]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
