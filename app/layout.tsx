import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// Archivo variable con eje de ancho: la misma familia sirve para títulos anchos y texto normal.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nicolas Bakanowski · Fullstack Developer",
  description:
    "Portfolio de Nicolas Bakanowski, Fullstack Developer especializado en React, Next.js, TypeScript, Node.js y Python. Productos web y SaaS de punta a punta.",
  openGraph: {
    title: "Nicolas Bakanowski · Fullstack Developer",
    description:
      "React, Next.js, TypeScript, Node.js y Python. Productos web y SaaS de punta a punta.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // La variable de la fuente va en <html>: Tailwind define sus tokens de fuente en :root.
    <html lang="es" className={archivo.variable}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
