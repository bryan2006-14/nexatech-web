import { Headphones, Rocket, Search, Settings } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Analizamos tu negocio",
    description:
      "Conocemos tus procesos, necesidades y los problemas que deseas resolver.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Configuramos la solución",
    description:
      "Adaptamos StockFlow ERP o desarrollamos una solución según tu empresa.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Implementamos el sistema",
    description:
      "Ponemos en funcionamiento la plataforma y capacitamos a tu equipo.",
  },
  {
    number: "04",
    icon: Headphones,
    title: "Te acompañamos",
    description:
      "Brindamos soporte, mantenimiento y mejoras cuando las necesites.",
  },
];

export function Process() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-blue-400">Nuestro proceso</p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            De la idea a una solución funcionando
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Trabajamos contigo en cada etapa para implementar una solución
            práctica y fácil de usar.
          </p>
        </div>

        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article
              key={number}
              className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                  <Icon size={23} />
                </div>

                <span className="text-3xl font-bold text-white/10">
                  {number}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold">{title}</h3>

              <p className="mt-3 leading-7 text-slate-400">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}