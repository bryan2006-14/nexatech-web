import {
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
      "Sistemas web adaptados a las necesidades reales de cada negocio.",
  },
  {
    icon: Boxes,
    title: "Sistemas empresariales",
    description:
      "Control de inventario, ventas, compras, clientes y proveedores.",
  },
  {
    icon: Laptop,
    title: "Páginas web",
    description:
      "Sitios modernos, rápidos y preparados para atraer nuevos clientes.",
  },
  {
    icon: Smartphone,
    title: "Diseño responsive",
    description:
      "Soluciones que funcionan correctamente en computadora, tablet y celular.",
  },
  {
    icon: Database,
    title: "Bases de datos",
    description:
      "Información segura, organizada y disponible cuando la necesites.",
  },
  {
    icon: Settings2,
    title: "Soporte y mantenimiento",
    description:
      "Acompañamiento técnico para mantener tus sistemas siempre operativos.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-blue-400">Nuestros servicios</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Soluciones digitales para hacer crecer tu empresa
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05]"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <Icon size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}