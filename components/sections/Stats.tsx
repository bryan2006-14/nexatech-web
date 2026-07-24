"use client";

import { motion } from "framer-motion";
import { Building2, ChartNoAxesCombined, Headphones, Zap } from "lucide-react";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  {
    icon: Building2,
    value: 50,
    prefix: "+",
    suffix: "",
    title: "Negocios potenciales",
    description:
      "Soluciones preparadas para diferentes tipos de empresas y comercios.",
  },
  {
    icon: ChartNoAxesCombined,
    value: 100,
    prefix: "",
    suffix: "%",
    title: "Control centralizado",
    description:
      "Ventas, compras, inventario, clientes y proveedores en un solo lugar.",
  },
  {
    icon: Zap,
    value: 24,
    prefix: "",
    suffix: "/7",
    title: "Acceso al sistema",
    description:
      "Consulta la información de tu negocio desde cualquier lugar.",
  },
  {
    icon: Headphones,
    value: 100,
    prefix: "",
    suffix: "%",
    title: "Acompañamiento",
    description:
      "Capacitación, implementación y soporte para nuestros clientes.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-slate-950 px-6 py-20 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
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
            Tecnología para crecer
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Una plataforma preparada para
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              mejorar tu negocio
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            StockFlow ERP reúne las herramientas necesarias para administrar tu
            empresa de forma sencilla, moderna y organizada.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map(
            ({
              icon: Icon,
              value,
              prefix,
              suffix,
              title,
              description,
            }) => (
              <motion.article
                key={title}
                variants={cardVariants}
                whileHover={{
                  y: -7,
                  transition: {
                    duration: 0.25,
                  },
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 text-center backdrop-blur-sm transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.055]"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 size-36 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/15" />

                <div className="relative mx-auto flex size-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500/20">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <div className="relative mt-6">
                  <AnimatedCounter
                    value={value}
                    prefix={prefix}
                    suffix={suffix}
                    duration={1700}
                    className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
                  />

                  <h3 className="mt-4 text-lg font-bold text-slate-100">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}