"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const links = [
  { name: "Inicio", href: "#inicio" },
  { name: "Servicios", href: "#servicios" },
  { name: "StockFlow ERP", href: "#stockflow" },
  { name: "Beneficios", href: "#nosotros" },
  { name: "Preguntas", href: "#preguntas" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/90 shadow-xl shadow-black/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="#inicio"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="relative flex size-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 shadow-lg shadow-blue-500/20">
            <span className="text-xl font-black text-white">N</span>
            <div className="absolute -right-3 -top-3 size-7 rounded-full bg-white/20" />
          </div>

          <div className="leading-tight">
            <p className="text-lg font-bold tracking-tight text-white">
              NexaTech
            </p>
            <p className="text-[11px] text-slate-400">
              Soluciones empresariales
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <WhatsAppButton
            label="Solicitar demostración"
            message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP."
            className="px-5 py-2.5 text-sm"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.name}
              </Link>
            ))}

            <WhatsAppButton
              label="Solicitar demostración"
              message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP."
              className="mt-3 w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}