import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/solutions";
import { SolutionCard } from "@/components/ui/SolutionCard";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

export function SolutionsSection() {
  return (
    <section
      id="soluciones"
      className="relative overflow-hidden bg-[#111827] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.14),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.10),_transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-[#1E293B] bg-[#0B1220] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
            Soluciones Operia
          </span>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
            Soluciones listas para adaptar a tu negocio
          </h2>

          <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
            No empezamos desde cero cada vez. Partimos de sistemas simples y los
            adaptamos al flujo real de tu empresa para ordenar ventas, stock,
            presupuestos, agro, logística y operaciones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {solutions.map((solution, index) => (
            <div
              key={solution.name}
              className={index === 0 ? "lg:col-span-2" : ""}
            >
              <SolutionCard
              icon={solution.icon}
              name={solution.name}
              slug={solution.slug}
              segment={solution.segment}
              badge={solution.badge}
              headline={solution.headline}
              description={solution.description}
              problem={solution.problem}
              promise={solution.promise}
              idealFor={solution.idealFor}
              modules={solution.modules}
              screens={solution.screens}
              metrics={solution.metrics}
              cta={solution.cta}
              whatsappMessage={solution.whatsappMessage}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#1E293B] bg-[#0B1220] p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              No sabés cuál elegir
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-[#F9FAFB] sm:text-3xl">
              Te ayudamos a detectar qué sistema necesita primero tu empresa.
            </h3>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0">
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
      </div>
    </section>
  );
}