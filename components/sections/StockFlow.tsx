import {
  BarChart3,
  Boxes,
  ShoppingCart,
  Truck,
  Users,
  WalletCards,
} from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const modules = [
  { icon: Boxes, text: "Inventario y productos" },
  { icon: ShoppingCart, text: "Ventas y comprobantes" },
  { icon: Truck, text: "Compras y proveedores" },
  { icon: Users, text: "Clientes" },
  { icon: BarChart3, text: "Reportes en tiempo real" },
  { icon: WalletCards, text: "Control financiero" },
];

export function StockFlow() {
  return (
    <section id="stockflow" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-950/60 to-slate-900 p-8 lg:p-14">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              Producto principal
            </span>

            <h2 className="mt-6 text-4xl font-bold sm:text-5xl">
              StockFlow ERP
            </h2>

            <p className="mt-4 text-xl text-blue-300">
              Controla tu negocio. Impulsa tu crecimiento.
            </p>

            <p className="mt-6 leading-8 text-slate-300">
              Una plataforma para administrar las operaciones de tu empresa
              desde un solo lugar, con información actualizada y fácil de
              entender.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {modules.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-white/10">
                    <Icon size={18} className="text-emerald-400" />
                  </div>
                  <span className="text-sm text-slate-200">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-7">
            <p className="text-sm text-slate-400">Ideal para</p>

            <div className="mt-5 flex flex-wrap gap-3">
              {[
                "Ferreterías",
                "Agropecuarias",
                "Minimarkets",
                "Distribuidoras",
                "Tiendas de repuestos",
                "Materiales de construcción",
              ].map((business) => (
                <span
                  key={business}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                >
                  {business}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 p-6">
              <p className="text-sm text-white/80">
                Administra tu empresa desde
              </p>
              <p className="mt-2 text-2xl font-bold">
                cualquier lugar y dispositivo
              </p>
            </div>
            <div className="mt-8">
  <WhatsAppButton
    label="Consultar por StockFlow ERP"
    message="Hola NexaTech, quiero información sobre StockFlow ERP, sus funciones y precio."
    variant="outline"
  />
</div>

          </div>
        </div>
      </div>
    </section>
  );
}