import type { Metadata } from "next";
import { Cinzel, Raleway } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "AI Services — Inteligencia Artificial al Servicio de tu Negocio",
  description:
    "Automatización, chatbots, agentes IA, consultoría y generación de contenido con inteligencia artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${raleway.variable}`}>
      <body className="min-h-full bg-[#050505] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
