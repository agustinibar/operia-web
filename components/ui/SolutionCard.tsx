import { ArrowRight, CheckCircle2, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

type SolutionMetric = {
  label: string;
  value: string;
};

type SolutionCardProps = {
  icon: LucideIcon;
  name: string;
  slug: string;
  segment: string;
  badge: string;
  headline: string;
  description: string;
  problem: string;
  promise: string;
  idealFor: string[];
  modules: string[];
  screens: string[];
  metrics: SolutionMetric[];
  cta: string;
  whatsappMessage: string;
};

export function SolutionCard({
  icon: Icon,
  name,
  slug,
  segment,
  badge,
  headline,
  description,
  problem,
  promise,
  idealFor,
  modules,
  screens,
  metrics,
  cta,
  whatsappMessage,
}: SolutionCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-[#1E293B] bg-[#111827] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/70 hover:shadow-2xl hover:shadow-blue-950/30 sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#0B1220] text-[#60A5FA] transition group-hover:border-[#2563EB]/70 group-hover:text-[#93C5FD]">
          <Icon className="h-6 w-6" />
        </div>

        <span className="rounded-full border border-[#1E293B] bg-[#0B1220] px-3 py-1 text-xs font-medium text-[#CBD5E1]">
          Sistema operativo
        </span>
      </div>

      <div>
        <p className="text-sm font-medium text-[#22C55E]">{segment}</p>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F9FAFB]">
          {name}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">{description}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium text-[#F9FAFB]">Ideal para:</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {idealFor.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#1E293B] bg-[#0B1220] px-3 py-1 text-xs text-[#CBD5E1]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-3 rounded-2xl border border-[#1E293B] bg-[#0B1220] p-4">
        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
          <p className="text-sm leading-6 text-[#CBD5E1]">
            Adaptable al flujo real de trabajo de tu empresa.
          </p>
        </div>

        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
          <p className="text-sm leading-6 text-[#CBD5E1]">
            Pensado para ordenar datos, estados, tareas y reportes.
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
        <Button
          href={getWhatsappLink(whatsappMessage)}
          variant="whatsapp"
          className="w-full sm:w-auto"
        >
          Pedir demo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <Button
          href={`/solutions/${slug}`}
          variant="secondary"
          className="w-full sm:w-auto"
        >
          Ver solución
        </Button>
      </div>
    </article>
  );
}