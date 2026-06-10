import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Package,
  Route,
  Tractor,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

const floatingCards = [
  {
    icon: CheckCircle2,
    title: "Nueva oportunidad",
    text: "Metalúrgica Norte · Sin contactar",
  },
  {
    icon: Package,
    title: "Stock bajo",
    text: "Bulones 8mm · Quedan 6",
  },
  {
    icon: BarChart3,
    title: "Presupuesto enviado",
    text: "Margen estimado · 34%",
  },
  {
    icon: Route,
    title: "Pedido asignado",
    text: "Chofer Martín · En camino",
  },
  {
    icon: Tractor,
    title: "Tarea agro pendiente",
    text: "Lote 3 · Aplicación",
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-4 pb-14 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-12"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.22),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(34,197,94,0.12),_transparent_30%)]" />

      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="max-w-3xl pt-0 lg:pt-8">
          <div className="mb-5 inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium text-[#CBD5E1] sm:text-sm">
            Implementación en 7 a 15 días
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[#F9FAFB] min-[380px]:text-5xl sm:text-6xl lg:text-7xl">
            Sistemas simples para operar mejor
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#CBD5E1] sm:mt-6 sm:text-lg sm:leading-8">
            Implementamos sistemas para PyMEs que necesitan ordenar ventas,
            stock, presupuestos, logística, agro y operaciones sin depender de
            Excel, papel o WhatsApp.
          </p>

          <p className="mt-5 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1] sm:text-sm sm:tracking-[0.25em]">
            CRM · Stock · Talleres · Agro · Logística
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button
              href={getWhatsappLink()}
              variant="whatsapp"
              className="w-full sm:w-auto"
            >
              Pedir diagnóstico gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              href="#soluciones"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Ver soluciones
            </Button>
          </div>
        </div>

        <div className="relative lg:pt-0">
          <div className="rounded-3xl border border-[#1E293B] bg-[#111827]/90 p-4 shadow-2xl shadow-blue-950/40 sm:p-5">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
              <div>
                <p className="text-sm text-[#CBD5E1]">Panel operativo</p>
                <h2 className="text-lg font-semibold text-[#F9FAFB] sm:text-xl">
                  Estado general
                </h2>
              </div>

              <div className="shrink-0 rounded-full bg-[#22C55E]/10 px-3 py-1 text-xs font-medium text-[#22C55E]">
                En orden
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {[
                ["Oportunidades activas", "18"],
                ["Presupuestos enviados", "12"],
                ["Stock bajo", "7"],
                ["Pedidos en ruta", "9"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4"
                >
                  <p className="text-xs text-[#CBD5E1] sm:text-sm">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-[#F9FAFB] sm:text-3xl">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-[#F9FAFB]">
                  Actividad reciente
                </p>
                <p className="text-xs text-[#CBD5E1]">Hoy</p>
              </div>

              <div className="space-y-3">
                {floatingCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.title}
                      className="flex items-center gap-3 rounded-xl border border-[#1E293B] bg-[#111827] p-3"
                    >
                      <div className="rounded-lg bg-[#2563EB]/10 p-2 text-[#60A5FA]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F9FAFB]">
                          {card.title}
                        </p>
                        <p className="truncate text-xs text-[#CBD5E1]">
                          {card.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}