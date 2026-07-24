"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  ShoppingCart,
} from "lucide-react";

const screenshots = [
  {
    id: 1,
    title: "Panel principal",
    description:
      "Consulta ventas, compras, productos y movimientos importantes desde un panel claro y moderno.",
    image: "/images/stockflow/dashboard.png",
    alt: "Panel principal de StockFlow ERP",
    icon: LayoutDashboard,
  },
  {
    id: 2,
    title: "Control de ventas",
    description:
      "Registra operaciones, consulta comprobantes y revisa el historial de ventas desde un solo lugar.",
    image: "/images/stockflow/ventas.png",
    alt: "Módulo de ventas de StockFlow ERP",
    icon: ShoppingCart,
  },
  {
    id: 3,
    title: "Gestión de inventario",
    description:
      "Controla existencias, productos con poco stock y movimientos de entrada y salida en tiempo real.",
    image: "/images/stockflow/inventario.png",
    alt: "Módulo de inventario de StockFlow ERP",
    icon: Boxes,
  },
  {
    id: 4,
    title: "Reportes empresariales",
    description:
      "Visualiza información útil para conocer el rendimiento de tu negocio y tomar mejores decisiones.",
    image: "/images/stockflow/reportes.png",
    alt: "Módulo de reportes de StockFlow ERP",
    icon: BarChart3,
  },
];

export function Screenshots() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeScreenshot = screenshots[activeIndex];

  const selectScreenshot = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((current) => (current + 1) % screenshots.length);
  };

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex(
      (current) => (current - 1 + screenshots.length) % screenshots.length
    );
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((current) => (current + 1) % screenshots.length);
    }, 6500);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="capturas"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8 lg:py-32"
    >
      {/* Luces decorativas */}
      <div className="pointer-events-none absolute left-[-220px] top-1/3 size-[480px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-[-200px] right-[-180px] size-[500px] rounded-full bg-emerald-500/10 blur-[160px]" />

      {/* Cuadrícula */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            Conoce StockFlow ERP
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Todo tu negocio desde una
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              plataforma moderna
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Una interfaz clara y sencilla para controlar las principales
            operaciones de tu empresa sin complicaciones.
          </p>
        </motion.div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.8fr_1.8fr]">
          {/* Selector lateral */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="space-y-3"
          >
            {screenshots.map((screenshot, index) => {
              const Icon = screenshot.icon;
              const isActive = activeIndex === index;

              return (
                <button
                  key={screenshot.id}
                  type="button"
                  onClick={() => selectScreenshot(index)}
                  className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition duration-300 ${
                    isActive
                      ? "border-blue-400/35 bg-blue-500/10"
                      : "border-white/10 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.045]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-screenshot"
                      className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-400 to-emerald-400"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl border transition ${
                        isActive
                          ? "border-blue-400/25 bg-blue-500/15 text-blue-300"
                          : "border-white/10 bg-white/[0.04] text-slate-500 group-hover:text-slate-300"
                      }`}
                    >
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3
                        className={`font-bold transition ${
                          isActive ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {screenshot.title}
                      </h3>

                      <p
                        className={`mt-2 text-sm leading-6 ${
                          isActive ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {screenshot.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Ventana del sistema */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="relative min-w-0"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-emerald-500/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
              {/* Barra superior */}
              <div className="flex items-center px-4 py-3">
                <div className="flex gap-2">
                  <span className="size-3 rounded-full bg-red-400" />
                  <span className="size-3 rounded-full bg-yellow-400" />
                  <span className="size-3 rounded-full bg-emerald-400" />
                </div>

                <div className="mx-auto rounded-full border border-white/5 bg-white/5 px-6 py-1 text-xs text-slate-500">
                  app.stockflow.pe
                </div>

                <div className="w-[52px]" />
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeScreenshot.id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 45 : -45,
                      scale: 0.985,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -45 : 45,
                      scale: 0.985,
                    }}
                    transition={{
                      duration: 0.42,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeScreenshot.image}
                      alt={activeScreenshot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-cover object-top"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Botones anterior y siguiente */}
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Mostrar captura anterior"
                  className="absolute left-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-white backdrop-blur transition hover:scale-105 hover:bg-slate-900"
                >
                  <ChevronLeft size={21} />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Mostrar captura siguiente"
                  className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-white backdrop-blur transition hover:scale-105 hover:bg-slate-900"
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            </div>

            {/* Indicadores móviles */}
            <div className="mt-6 flex justify-center gap-2 lg:hidden">
              {screenshots.map((screenshot, index) => (
                <button
                  key={screenshot.id}
                  type="button"
                  onClick={() => selectScreenshot(index)}
                  aria-label={`Mostrar ${screenshot.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-blue-400"
                      : "w-2 bg-slate-700"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}