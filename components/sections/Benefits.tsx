import { Clock3, LineChart, LockKeyhole, Zap } from "lucide-react";

const benefits = [
  {
    icon: Clock3,
    title: "Ahorra tiempo",
    text: "Automatiza tareas repetitivas y reduce procesos manuales.",
  },
  {
    icon: LineChart,
    title: "Toma mejores decisiones",
    text: "Consulta reportes y datos importantes en tiempo real.",
  },
  {
    icon: LockKeyhole,
    title: "Información segura",
    text: "Control de accesos y respaldo de información empresarial.",
  },
  {
    icon: Zap,
    title: "Crece sin límites",
    text: "Una solución preparada para acompañar el crecimiento de tu negocio.",
  },
];

export function Benefits() {
  return (
    <section id="nosotros" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-semibold text-emerald-400">
              ¿Por qué elegir NexaTech?
            </p>

            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
              Tecnología simple para problemas reales
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Diseñamos soluciones fáciles de utilizar, adaptadas a la realidad
              de cada empresa y enfocadas en mejorar sus resultados.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
              >
                <Icon className="text-blue-400" />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}