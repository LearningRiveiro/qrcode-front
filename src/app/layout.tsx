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
    <html lang="es" className="light"> 
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* El fondo universal se define aquí y usa las variables CSS */}
        <div className="grid grid-rows-[auto_1fr_auto] min-h-full bg-gray-800 w-full p-4 bg-background text-foreground">
          <ConditionalNavbar />
          <main className="w-full min-h-[calc(100vh-130px)]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
