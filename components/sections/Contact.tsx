"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const contactItems = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Atención rápida y directa",
  },
  {
    icon: Mail,
    title: "Correo",
    value: "contacto@nexatech.pe",
  },
  {
    icon: Phone,
    title: "Teléfono",
    value: "+51 929920851",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    value: "San Martín, Perú",
  },
];

const benefits = [
  "Demostración personalizada de StockFlow ERP",
  "Evaluación de las necesidades de tu negocio",
  "Orientación sobre implementación y soporte",
];

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute left-[-180px] top-24 size-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-[-180px] right-[-160px] size-[460px] rounded-full bg-emerald-500/10 blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
              Hablemos de tu proyecto
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Lleva el control de tu negocio
              <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                al siguiente nivel
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              Cuéntanos cómo funciona tu empresa y te mostraremos cómo StockFlow
              ERP puede ayudarte a organizar tus operaciones, ahorrar tiempo y
              tomar mejores decisiones.
            </p>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-emerald-400"
                  />
                  <span className="text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton
                label="Solicitar demostración"
                message="Hola NexaTech, quiero solicitar una demostración de StockFlow ERP para mi negocio."
              />

              <a
                href="mailto:contacto@nexatech.pe"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 font-semibold text-white transition duration-300 hover:border-blue-400/30 hover:bg-blue-500/10"
              >
                Escribir por correo
                <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-emerald-500/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

              <h3 className="text-2xl font-bold text-white">
                Información de contacto
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                Estamos disponibles para ayudarte a conocer la solución y
                resolver tus dudas.
              </p>

              <div className="mt-8 space-y-4">
                {contactItems.map(({ icon: Icon, title, value }) => (
                  <div
                    key={title}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4 transition duration-300 hover:border-blue-400/25 hover:bg-slate-900/70"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-105 group-hover:bg-blue-500/20">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {title}
                      </p>

                      <p className="mt-1 font-semibold text-slate-200">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-emerald-400/15 bg-emerald-500/[0.06] p-4">
                <p className="text-sm leading-6 text-emerald-200">
                  Primera orientación sin compromiso para conocer las
                  necesidades de tu negocio.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}