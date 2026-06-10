import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { whyOperiaItems } from "@/data/whyOperia";
import { WhyOperiaCard } from "@/components/ui/WhyOperiaCard";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

const comparisonItems = [
  {
    bad: "Planillas que se rompen, se duplican o dependen de una sola persona.",
    good: "Datos ordenados, visibles y accesibles para el equipo.",
  },
  {
    bad: "Presupuestos armados a mano sin historial ni margen claro.",
    good: "Presupuestos, estados y costos registrados en un flujo simple.",
  },
  {
    bad: "Mensajes de WhatsApp mezclados con pedidos, tareas y reclamos.",
    good: "Seguimiento por cliente, trabajo, pedido, oportunidad o tarea.",
  },
  {
    bad: "Sistemas genéricos que no coinciden con la forma real de trabajar.",
    good: "Soluciones base adaptadas al flujo operativo de tu empresa.",
  },
];

export function WhyOperiaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.16),_transparent_32%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
            Por qué Operia
          </span>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
            Software práctico para empresas reales
          </h2>

          <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
            Operia no busca complicar tu empresa con herramientas enormes.
            Implementamos sistemas simples, claros y acompañados para ordenar la
            operación diaria y mejorar el seguimiento.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {whyOperiaItems.map((item) => (
            <WhyOperiaCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#1E293B] bg-[#111827]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-[#1E293B] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
                El cambio concreto
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#F9FAFB] sm:text-3xl">
                De procesos dispersos a una operación más clara.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#CBD5E1] sm:text-base">
                La mayoría de las PyMEs no necesita un sistema gigante. Necesita
                dejar de perder información, responder más rápido, controlar
                costos y tener visibilidad sobre lo que pasa todos los días.
              </p>

              <div className="mt-8">
                <Button
                  href={getWhatsappLink()}
                  variant="whatsapp"
                  className="w-full sm:w-auto"
                >
                  Quiero ordenar mi operación
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="space-y-5">
                {comparisonItems.map((item) => (
                  <div
                    key={item.bad}
                    className="grid gap-3 rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4 sm:grid-cols-2"
                  >
                    <div className="flex gap-3">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                      <p className="text-sm leading-6 text-[#CBD5E1]">
                        {item.bad}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
                      <p className="text-sm leading-6 text-[#F9FAFB]">
                        {item.good}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6">
            <p className="text-3xl font-semibold text-[#F9FAFB]">7 a 15</p>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              días para una implementación inicial según el alcance.
            </p>
          </div>

          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6">
            <p className="text-3xl font-semibold text-[#F9FAFB]">5</p>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              soluciones base para adaptar a distintos tipos de operación.
            </p>
          </div>

          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6">
            <p className="text-3xl font-semibold text-[#F9FAFB]">1</p>
            <p className="mt-2 text-sm text-[#CBD5E1]">
              objetivo: que tu empresa trabaje con más orden y menos dependencia
              de Excel, papel o WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}