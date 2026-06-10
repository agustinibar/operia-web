import { ArrowRight, ClipboardCheck } from "lucide-react";
import { processSteps } from "@/data/process";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="bg-[#0B1220] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
              Cómo trabajamos
            </span>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
              De Excel, papel y WhatsApp a un sistema funcionando
            </h2>
          </div>

          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#0B1220] text-[#22C55E]">
              <ClipboardCheck className="h-6 w-6" />
            </div>

            <p className="text-base leading-8 text-[#CBD5E1]">
              No te damos una herramienta vacía para que la resuelvas solo.
              Relevamos tu operación, diseñamos el flujo, configuramos el sistema,
              cargamos los datos iniciales y acompañamos al equipo en el uso real.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <ProcessStep
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#1E293B] bg-[#111827]">
          <div className="grid gap-0 lg:grid-cols-[1fr_0.9fr]">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
                Implementación guiada
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#F9FAFB] sm:text-3xl">
                El objetivo no es solo tener software. Es que tu equipo lo use.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#CBD5E1] sm:text-base">
                Por eso Operia trabaja con sistemas simples, pantallas claras y
                procesos concretos. La implementación se enfoca en ordenar la
                operación diaria, no en sumar complejidad innecesaria.
              </p>

              <div className="mt-8">
                <Button
                  href={getWhatsappLink()}
                  variant="whatsapp"
                  className="w-full sm:w-auto"
                >
                  Pedir diagnóstico gratis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="border-t border-[#1E293B] bg-[#0B1220] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div className="space-y-4">
                {[
                  "Relevamiento del proceso actual",
                  "Definición de estados y datos clave",
                  "Configuración de la solución base",
                  "Carga inicial de información",
                  "Capacitación del equipo",
                  "Ajustes después del uso real",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#1E293B] bg-[#111827] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/10 text-xs font-bold text-[#22C55E]">
                      ✓
                    </span>

                    <p className="text-sm text-[#CBD5E1]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}