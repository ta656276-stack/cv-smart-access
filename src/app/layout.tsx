import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "CV Smart Access — Tu carrera, sin barreras",
    template: "%s | CV Smart Access",
  },
  description:
    "Plataforma accesible de gestión de CV y orientación laboral para personas mayores de 40 años y personas con discapacidad.",
  keywords: [
    "CV",
    "currículum",
    "empleo",
    "accesibilidad",
    "mayores de 40",
    "discapacidad",
    "trabajo",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    title: "CV Smart Access — Tu carrera, sin barreras",
    description:
      "Plataforma accesible de gestión de CV y orientación laboral.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
