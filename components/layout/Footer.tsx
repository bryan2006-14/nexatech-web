import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

import { NexaTechLogo } from "@/components/ui/NexaTechLogo";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "StockFlow ERP", href: "#stockflow" },
  { label: "Capturas", href: "#capturas" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas frecuentes", href: "#faq" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 px-6 pb-8 pt-16 lg:px-8">
      {/* Luces decorativas */}
      <div className="pointer-events-none absolute bottom-[-220px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[160px]" />

      <div className="pointer-events-none absolute left-[-180px] top-20 h-[350px] w-[350px] rounded-full bg-cyan-500/5 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Información principal */}
        <div className="lg:col-span-2">
          <Link
            href="#inicio"
            className="inline-flex items-center"
            aria-label="Ir al inicio de NexaTech"
          >
            <NexaTechLogo className="h-12 text-2xl sm:h-14 sm:text-3xl" />
          </Link>

          <p className="mt-6 max-w-md leading-7 text-slate-400">
            Tecnología que conecta y hace crecer los negocios. Desarrollamos
            soluciones empresariales modernas para optimizar procesos, aumentar
            la productividad y facilitar la toma de decisiones.
          </p>

          <div className="mt-6">
            <a
              href="https://nexatech.pe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-300"
            >
              <Globe size={18} />
              nexatech.pe
            </a>
          </div>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="font-bold text-white">Navegación</h3>

          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-slate-400 transition duration-300 hover:text-blue-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="font-bold text-white">Contacto</h3>

          <ul className="mt-5 space-y-4 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <Mail
                size={18}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <a
                href="mailto:contacto@nexatech.pe"
                className="break-all transition duration-300 hover:text-white"
              >
                contacto@nexatech.pe
              </a>
            </li>

            <li className="flex items-start gap-3">
              <Phone
                size={18}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <a
                href="tel:+51929920851"
                className="transition duration-300 hover:text-white"
              >
                +51 929 920 851
              </a>
            </li>

            <li className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-blue-400"
              />

              <span>San Martín, Perú</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Parte inferior */}
      <div className="relative mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} NexaTech. Todos los derechos reservados.</p>

        <p className="sm:text-right">
          StockFlow ERP · Controla tu negocio. Impulsa tu crecimiento.
        </p>
      </div>
    </footer>
  );
}