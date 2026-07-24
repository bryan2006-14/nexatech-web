"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  Code2,
  Database,
  Laptop,
  Settings2,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Desarrollo de software",
    description:
      "Creamos sistemas web personalizados, eficientes y adaptados a los procesos reales de tu negocio.",
    number: "01",
  },
  {
    icon: Boxes,
    title: "Sistemas empresariales",
    description:
      "Digitalizamos el control de inventario, ventas, compras, clientes, proveedores y operaciones.",
    number: "02",
  },
  {
    icon: Laptop,
    title: "Páginas web",
    description:
      "Diseñamos sitios modernos, rápidos y profesionales que fortalecen la presencia digital de tu empresa.",
    number: "03",
  },
  {
    icon: Smartphone,
    title: "Diseño responsive",
    description:
      "Desarrollamos soluciones que se adaptan correctamente a computadoras, tablets y celulares.",
    number: "04",
  },
  {
    icon: Database,
    title: "Bases de datos",
    description:
      "Organizamos y protegemos la información de tu empresa para que esté disponible cuando la necesites.",
    number: "05",
  },
  {
    icon: Settings2,
    title: "Soporte y mantenimiento",
    description:
      "Brindamos acompañamiento técnico para mantener tus sistemas actualizados, seguros y operativos.",
    number: "06",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export function Services() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8 lg:py-32"
    >
      {/* Luces decorativas */}
      <div className="pointer-events-none absolute left-[-220px] top-40 size-[450px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-[-200px] right-[-180px] size-[480px] rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Patrón de cuadrícula */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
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
          <span className="inline-flex items-center rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300 backdrop-blur">
            Nuestros servicios
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Soluciones digitales diseñadas para
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              impulsar tu empresa
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            En NexaTech desarrollamos tecnología moderna que ayuda a mejorar
            procesos, reducir tareas manuales y tomar mejores decisiones.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map(
            ({ icon: Icon, title, description, number }, index) => (
              <motion.article
                key={title}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: {
                    duration: 0.25,
                  },
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-lg shadow-black/10 backdrop-blur-sm transition-colors duration-300 hover:border-blue-400/30 hover:bg-white/[0.055]"
              >
                {/* Brillo superior */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Resplandor al pasar el mouse */}
                <div className="pointer-events-none absolute -right-20 -top-20 size-44 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/15" />

                <div className="relative flex items-start justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:border-blue-400/30 group-hover:bg-blue-500/20">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold tracking-widest text-slate-700 transition-colors duration-300 group-hover:text-blue-400/60">
                    {number}
                  </span>
                </div>

                <div className="relative mt-7">
                  <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
                    {title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {description}
                  </p>
                </div>

                <div className="relative mt-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors duration-300 group-hover:text-blue-400">
                  Conocer más

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                {/* Línea inferior animada */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-500 group-hover:w-full" />

                {/* Fondo decorativo individual */}
                <div
                  className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    index % 2 === 0
                      ? "bg-gradient-to-br from-blue-500/[0.04] to-transparent"
                      : "bg-gradient-to-br from-cyan-500/[0.04] to-transparent"
                  }`}
                />
              </motion.article>
            )
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex justify-center"
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-4 text-center text-sm text-slate-400 backdrop-blur">
            ¿Necesitas una solución diferente?{" "}
            <a
              href="#contacto"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Cuéntanos sobre tu proyecto
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}