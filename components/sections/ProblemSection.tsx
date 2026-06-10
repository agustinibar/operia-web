import { problems } from "@/data/problems";
import { ProblemCard } from "@/components/ui/ProblemCard";

export function ProblemSection() {
  return (
    <section className="border-y border-[#1E293B] bg-[#0B1220] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
            Problemas que resolvemos
          </span>

          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
            Tu empresa puede estar vendiendo, pero perdiendo control operativo
          </h2>

          <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
            Cuando las consultas quedan en WhatsApp, los presupuestos se arman
            a mano, el stock se controla en Excel o las tareas se coordinan de
            palabra, la empresa pierde tiempo, ventas y margen.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {problems.map((problem) => (
            <ProblemCard
              key={problem.title}
              icon={problem.icon}
              title={problem.title}
              description={problem.description}
            />
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#1E293B] bg-[#111827] p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Señal clara
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-[#F9FAFB] sm:text-3xl">
              Si todo depende de una persona, una planilla o un chat, tu operación
              está en riesgo.
            </h3>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base lg:mt-0">
            Operia convierte esos procesos dispersos en sistemas simples, con
            datos visibles, estados claros y seguimiento real para que tu empresa
            pueda operar con más control.
          </p>
        </div>
      </div>
    </section>
  );
}