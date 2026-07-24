"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { NexaTechLogo } from "@/components/ui/NexaTechLogo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "StockFlow", href: "#stockflow" },
  { label: "Capturas", href: "#capturas" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#faq" },
  { label: "Negocios", href: "#negocios" },
  { label: "Contacto", href: "#contacto" },
  { label: "Opiniones", href: "#testimonios" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "border-b border-white/10 bg-slate-950/90 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-8"
        aria-label="Navegación principal"
      >
        <Link
          href="#inicio"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center"
          aria-label="Ir al inicio de NexaTech"
        >
          <NexaTechLogo className="h-10 text-xl sm:h-11 sm:text-2xl" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-slate-300 transition duration-300 hover:text-white"
            >
              {link.label}

              <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-px w-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 transition-all duration-300 hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <WhatsAppButton
            label="Solicitar demostración"
            message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP para mi negocio."
          />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.08] lg:hidden"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isOpen
            ? "max-h-[650px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 pb-7 pt-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-xl border border-transparent px-4 py-3 font-medium text-slate-300 transition duration-300 hover:border-white/10 hover:bg-white/[0.05] hover:text-white"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-3">
            <WhatsAppButton
              label="Solicitar demostración"
              message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP para mi negocio."
            />
          </div>
        </div>
      </div>
    </header>
  );
}