import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function CTA() {
  return (
    <section id="contacto" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 to-emerald-500 px-8 py-16 text-center">
        <h2 className="text-4xl font-bold sm:text-5xl">
          Lleva tu negocio al siguiente nivel
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
          Solicita una demostración de StockFlow ERP y descubre cómo podemos
          ayudarte a mejorar el control de tu empresa.
        </p>

        <Link
          href="https://wa.me/929920851?text=Hola%20NexaTech,%20quiero%20una%20demostración%20de%20StockFlow%20ERP"
          target="_blank"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 transition hover:scale-105"
        >
          <MessageCircle size={20} />
          Contactar por WhatsApp
        </Link>
      </div>
    </section>
  );
}