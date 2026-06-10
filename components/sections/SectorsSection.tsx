import {
  Building2,
  Factory,
  Hammer,
  Package,
  Truck,
  Wrench,
} from "lucide-react";
import { sectors } from "@/data/sectors";
import { SectorPill } from "@/components/ui/SectorPill";

const featuredSectors = [
  {
    icon: Wrench,
    title: "Talleres y servicios técnicos",
    description:
      "Trabajos, clientes, presupuestos, costos, repuestos, mano de obra y margen real.",
  },
  {
    icon: Package,
    title: "Comercios con stock",
    description:
      "Productos, proveedores, entradas, salidas, alertas y control de inventario.",
  },
  {
    icon: Truck,
    title: "Logística y distribución",
    description:
      "Pedidos, choferes, rutas, estados de entrega, comprobantes y seguimiento.",
  },
  {
    icon: Factory,
    title: "Empresas operativas",
    description:
      "Tareas, clientes, procesos internos, equipos de trabajo y reportes simples.",
  },
];

export function SectorsSection() {
  return (
    <section
      id="sectores"
      className="border-y border-[#1E293B] bg-[#111827] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <span className="inline-flex rounded-full border border-[#1E293B] bg-[#0B1220] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
              Sectores
            </span>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
              Pensado para empresas que operan todos los días
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
              Operia está pensado para negocios donde cada consulta, pedido,
              presupuesto, tarea o entrega impacta directamente en ventas,
              costos y margen.
            </p>

            <div className="mt-8 rounded-3xl border border-[#1E293B] bg-[#0B1220] p-5 sm:p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#111827] text-[#22C55E]">
                <Building2 className="h-6 w-6" />
              </div>

              <h3 className="text-xl font-semibold text-[#F9FAFB]">
                Si tu empresa depende de seguimiento diario, Operia puede ayudarte.
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
                Trabajamos con empresas que necesitan ordenar su operación sin implementar
  sistemas complejos, caros o difíciles de usar. Si hoy tu equipo se organiza
  con Excel, papel o WhatsApp, podemos ayudarte a pasar a un flujo más claro.
              </p>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {featuredSectors.map((sector) => {
                const Icon = sector.icon;

                return (
                  <article
                    key={sector.title}
                    className="rounded-3xl border border-[#1E293B] bg-[#0B1220] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/70 sm:p-6"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E293B] bg-[#111827] text-[#60A5FA]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="text-lg font-semibold text-[#F9FAFB]">
                      {sector.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#CBD5E1]">
                      {sector.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 rounded-3xl border border-[#1E293B] bg-[#0B1220] p-5 sm:p-6">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
                Rubros objetivo
              </p>

              <div className="flex flex-wrap gap-2.5">
                {sectors.map((sector) => (
                  <SectorPill key={sector} name={sector} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}