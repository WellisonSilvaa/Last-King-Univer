import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Last Kings Barbearia — Experiência Gamificada 16-Bit",
  description: "Sistema de agendamento de barbearia com experiência RPG em pixel art 16-bit inspirada nos grandes clássicos do SNES.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0D0D0D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-dominant text-white h-[100dvh] w-screen overflow-hidden select-none">
        {children}
      </body>
    </html>
  );
}
