import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { solutions } from "@/data/solutions";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

type SolutionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({
    slug: solution.slug,
  }));
}

export async function generateMetadata({ params }: SolutionPageProps) {
  const { slug } = await params;

  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    return {
      title: "Solución no encontrada | Operia",
    };
  }

  return {
    title: `${solution.name} | Operia`,
    description: solution.description,
  };
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { slug } = await params;

  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    notFound();
  }

  const Icon = solution.icon;

  return (
    <main className="min-h-screen bg-[#0B1220] text-[#F9FAFB]">
       <div className="border-b border-[#1E293B] bg-[#0B1220]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Button href="/" variant="secondary" className="w-fit">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a Operia
        </Button>

        <span className="hidden text-sm text-[#CBD5E1] sm:inline">
          {solution.name}
        </span>
      </div>
    </div>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.12),_transparent_30%)]" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
              {solution.segment}
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#F9FAFB] sm:text-5xl lg:text-6xl">
              {solution.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#CBD5E1]">
              {solution.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={getWhatsappLink(solution.whatsappMessage)}
                variant="whatsapp"
              >
                {solution.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button href="#como-funciona" variant="secondary">
                Ver cómo funciona
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-5 shadow-2xl shadow-blue-950/30">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-[#CBD5E1]">Demo conceptual</p>
                <h2 className="text-xl font-semibold text-[#F9FAFB]">
                  {solution.name}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#0B1220] text-[#60A5FA]">
                <Icon className="h-6 w-6" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {solution.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4"
                >
                  <p className="text-2xl font-semibold text-[#F9FAFB]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#CBD5E1]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4">
              <p className="mb-3 text-sm font-medium text-[#F9FAFB]">
                Pantallas incluidas
              </p>

              <div className="space-y-3">
                {solution.screens.map((screen) => (
                  <div
                    key={screen}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#1E293B] bg-[#111827] px-3 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                      <p className="text-sm font-medium text-[#F9FAFB]">
                        {screen}
                      </p>
                    </div>

                    <span className="rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1 text-xs text-[#93C5FD]">
                      Demo
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="problema" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Problema
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Lo que suele pasar antes de implementar un sistema simple
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
              {solution.problem}
            </p>
          </div>

          <div className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Resultado
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Qué cambia cuando la información queda ordenada
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
              {solution.promise}
            </p>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Cómo funciona
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Una solución simple, implementada sobre el flujo real de tu empresa.
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
              No buscamos imponer procesos complejos. Primero entendemos cómo
              trabaja tu empresa y después adaptamos el sistema para ordenar lo
              que hoy está disperso.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "1. Relevamos el proceso",
                text: "Entendemos cómo trabajan hoy, qué datos usan y dónde se pierde información.",
              },
              {
                title: "2. Adaptamos la solución",
                text: "Configuramos pantallas, estados, campos y reportes según tu operación.",
              },
              {
                title: "3. Dejamos el sistema listo",
                text: "Entregamos una herramienta simple para que el equipo pueda empezar a usarla.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-3xl border border-[#1E293B] bg-[#111827] p-6"
              >
                <h3 className="text-xl font-semibold text-[#F9FAFB]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="modulos" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Módulos
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Qué incluye {solution.name}
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1]">
              La primera versión se enfoca en lo necesario para ordenar el área
              sin sumar complejidad innecesaria.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {solution.modules.map((module) => (
              <div
                key={module}
                className="flex gap-3 rounded-2xl border border-[#1E293B] bg-[#111827] p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
                <p className="text-sm leading-6 text-[#CBD5E1]">{module}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="para-quien" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
            Para quién es
          </p>

          <h2 className="mt-4 text-3xl font-semibold">
            Pensado para PyMEs reales que necesitan ordenar su operación.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {solution.idealFor.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#1E293B] bg-[#0B1220] px-3 py-1 text-sm text-[#CBD5E1]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="cta-final" className="px-4 py-16 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Próximo paso
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Veamos si {solution.name} encaja con tu empresa.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-8 text-[#CBD5E1]">
              Pedí una demo conceptual y revisamos qué habría que adaptar para
              que el sistema funcione con tu proceso real.
            </p>
          </div>

          <Button
            href={getWhatsappLink(solution.whatsappMessage)}
            variant="whatsapp"
            className="mt-6 w-full sm:w-auto lg:mt-0"
          >
            {solution.cta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </main>
  );
}