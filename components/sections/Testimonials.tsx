"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendoza",
    position: "Propietario de ferretería",
    text:
      "Ahora tenemos un mejor control del inventario y encontramos cualquier producto en segundos. La diferencia en la organización fue inmediata.",
  },
  {
    name: "María Sánchez",
    position: "Administradora de distribuidora",
    text:
      "Las ventas y compras quedaron centralizadas en un solo sistema. Los reportes nos ayudan a tomar decisiones mucho más rápido.",
  },
  {
    name: "Luis Ramírez",
    position: "Gerente comercial",
    text:
      "El sistema es intuitivo, rápido y fácil de usar. El soporte durante la implementación fue excelente.",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="bg-slate-900 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            Opiniones
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Lo que destacan nuestros clientes
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Empresas que buscan mayor control, organización y crecimiento.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8"
            >
              <Quote className="mb-5 text-blue-400" size={34} />

              <p className="leading-8 text-slate-300">
                {item.text}
              </p>

              <div className="mt-8 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <div className="mt-6">
                <h3 className="font-semibold text-white">
                  {item.name}
                </h3>

                <p className="text-sm text-slate-400">
                  {item.position}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}