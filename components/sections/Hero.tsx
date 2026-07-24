"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, PlayCircle } from "lucide-react";

import { ParticlesBackground } from "@/components/ui/ParticlesBackground";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden px-6 pb-24 pt-36 lg:px-8 lg:pt-44"
    >
      <ParticlesBackground />

      <div className="absolute inset-0 -z-20 bg-slate-950" />

      <div className="absolute left-[-180px] top-[-120px] -z-10 size-[520px] rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute right-[-180px] top-20 -z-10 size-[480px] rounded-full bg-emerald-500/15 blur-[140px]" />

      <div className="absolute left-1/2 top-[480px] -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 backdrop-blur">
            Software empresarial creado para negocios peruanos
          </span>

          <h1 className="mt-7 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Controla mejor tu negocio y
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              toma decisiones con confianza
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            NexaTech desarrolla soluciones modernas para administrar ventas,
            inventario, compras, clientes, proveedores y reportes desde un solo
            lugar.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton
              label="Solicitar demostración"
              message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP para mi negocio."
            />

            <Link
              href="#stockflow"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition duration-300 hover:border-white/25 hover:bg-white/10"
            >
              <PlayCircle size={19} />
              Ver cómo funciona
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-400" />
              Implementación personalizada
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-400" />
              Capacitación incluida
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-400" />
              Soporte técnico
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-blue-600/25 via-cyan-500/10 to-emerald-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-yellow-400" />
              <span className="size-3 rounded-full bg-emerald-400" />

              <div className="mx-auto rounded-full border border-white/5 bg-white/5 px-8 py-1 text-xs text-slate-500">
                StockFlow ERP
              </div>

              <div className="w-[60px]" />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/stockflow-dashboard.png"
                alt="Panel principal de StockFlow ERP"
                width={1600}
                height={900}
                priority
                className="h-auto w-full"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute -bottom-7 left-6 hidden rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur md:block"
          >
            <p className="text-xs text-slate-400">
              Información en tiempo real
            </p>

            <p className="mt-1 font-bold text-emerald-400">
              Tu negocio bajo control
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="absolute -right-4 top-24 hidden rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur lg:block"
          >
            <p className="text-xs text-slate-400">Acceso disponible</p>

            <p className="mt-1 font-bold text-blue-400">
              Desde cualquier lugar
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}