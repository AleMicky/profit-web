import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Profit Business Partner",
  description: "Consultoría estratégica orientada a la rentabilidad y crecimiento sostenible",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="background-effects" />
        {children}
      </body>
    </html>
  );
}
