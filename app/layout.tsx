import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NexaTech | Soluciones empresariales",
    template: "%s | NexaTech",
  },
  description:
    "Desarrollamos sistemas empresariales, páginas web y soluciones digitales. Conoce StockFlow ERP para controlar inventario, ventas, compras y reportes.",
  keywords: [
    "NexaTech",
    "StockFlow ERP",
    "sistema de inventario",
    "sistema de ventas",
    "software empresarial",
    "ERP Perú",
  ],
  authors: [
    {
      name: "NexaTech",
    },
  ],
  openGraph: {
    title: "NexaTech | Soluciones empresariales",
    description:
      "Tecnología que conecta y hace crecer los negocios.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}