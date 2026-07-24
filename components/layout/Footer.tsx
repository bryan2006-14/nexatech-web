import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div>
          <p className="text-xl font-bold">NexaTech</p>
          <p className="mt-1 text-sm text-slate-400">
            Tecnología que conecta y hace crecer los negocios.
          </p>
        </div>

        <div className="flex justify-center gap-6 text-sm text-slate-400">
          <Link href="#inicio" className="hover:text-white">
            Inicio
          </Link>
          <Link href="#servicios" className="hover:text-white">
            Servicios
          </Link>
          <Link href="#stockflow" className="hover:text-white">
            StockFlow ERP
          </Link>
        </div>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} NexaTech
        </p>
      </div>
    </footer>
  );
}