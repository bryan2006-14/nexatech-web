"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Construction,
  PackageOpen,
  ShoppingBasket,
  Store,
  Tractor,
  Wrench,
} from "lucide-react";

const industries = [
  {
    icon: Wrench,
    title: "Ferreterías",
    description:
      "Controla productos, stock, compras, ventas, clientes y proveedores.",
  },
  {
    icon: Tractor,
    title: "Agropecuarias",
    description:
      "Administra insumos agrícolas, productos veterinarios y movimientos de almacén.",
  },
  {
    icon: PackageOpen,
    title: "Tiendas de repuestos",
    description:
      "Organiza repuestos, categorías, existencias y búsquedas rápidas.",
  },
  {
    icon: Store,
    title: "Distribuidoras",
    description:
      "Controla compras, ventas, clientes frecuentes y grandes volúmenes de productos.",
  },
  {
    icon: ShoppingBasket,
    title: "Minimarkets y bodegas",
    description:
      "Registra operaciones diarias y mantén actualizado el inventario.",
  },
  {
    icon: Construction,
    title: "Materiales de construcción",
    description:
      "Gestiona productos, proveedores, precios y movimientos de almacén.",
  },
  {
    icon: Building2,
    title: "Casas comerciales",
    description:
      "Administra electrodomésticos, clientes, ventas y disponibilidad de productos.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function Industries() {
  return (
    <section
      id="negocios"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute left-[-180px] top-24 size-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-[-180px] right-[-160px] size-[450px] rounded-full bg-emerald-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            Sectores comerciales
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            StockFlow ERP se adapta a
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              diferentes tipos de negocios
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Una plataforma flexible para empresas que necesitan controlar sus
            productos, operaciones y crecimiento desde un solo lugar.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {industries.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              variants={itemVariants}
              whileHover={{
                y: -7,
                transition: {
                  duration: 0.25,
                },
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.055]"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-blue-500/0 blur-3xl transition duration-500 group-hover:bg-blue-500/15" />

              <div className="relative flex size-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500/20">
                <Icon size={27} strokeWidth={1.8} />
              </div>

              <h3 className="relative mt-6 text-xl font-bold text-white">
                {title}
              </h3>

              <p className="relative mt-3 leading-7 text-slate-400">
                {description}
              </p>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}