"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "¿StockFlow ERP funciona desde cualquier lugar?",
    answer:
      "Sí. Puedes ingresar desde una computadora, tablet o celular con conexión a Internet.",
  },
  {
    question: "¿El sistema se adapta a diferentes negocios?",
    answer:
      "Sí. Puede utilizarse en ferreterías, agropecuarias, distribuidoras, minimarkets, tiendas de repuestos y otros negocios.",
  },
  {
    question: "¿Brindan capacitación para utilizar el sistema?",
    answer:
      "Sí. Durante la implementación capacitamos a los responsables del negocio para que puedan utilizar correctamente cada módulo.",
  },
  {
    question: "¿Incluye soporte técnico?",
    answer:
      "Sí. Ofrecemos acompañamiento, soporte técnico y mantenimiento según el plan contratado.",
  },
  {
    question: "¿Puedo solicitar funciones personalizadas?",
    answer:
      "Sí. Evaluamos las necesidades de tu empresa y podemos desarrollar módulos o funciones adicionales.",
  },
];

export function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="preguntas" className="px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-semibold text-emerald-400">
            Preguntas frecuentes
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Resolvemos tus dudas
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            Conoce más sobre StockFlow ERP, su implementación y el soporte de
            NexaTech.
          </p>
        </div>

        <div className="space-y-4">
          {questions.map((item, index) => {
            const isOpen = active === index;

            return (
              <article
                key={item.question}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left"
                >
                  <span className="font-semibold">{item.question}</span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-slate-400 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-7 text-slate-400">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}