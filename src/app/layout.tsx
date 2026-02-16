import type { Metadata } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import { PrimeReactProvider } from "primereact/api";
import "./globals.scss";

import "primereact/resources/themes/lara-light-cyan/theme.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Builder Timeline",
  description:
    "Builder Timeline é um aplicativo que te ajuda a gerenciar suas melhorias de Clash of Clans em andamento e simular utilização de poções.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/clash.svg" />
      </head>
      <body className={`${inter.className} ${archivoBlack.className}`}>
        <PrimeReactProvider>{children}</PrimeReactProvider>
      </body>
    </html>
  );
}
