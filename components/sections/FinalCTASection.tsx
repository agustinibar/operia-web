import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";

const benefits = [
  "Sin compromiso",
  "Diagnóstico gratuito",
  "Respuesta por WhatsApp",
];

export function FinalCTASection() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#111827] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_center,_rgba(37,99,235,0.18),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.14),_transparent_32%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="rounded-[2rem] border border-[#1E293B] bg-[#0B1220]/95 p-6 shadow-2xl shadow-blue-950/30 sm:p-8 lg:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#111827] text-[#22C55E]">
            <MessageCircle className="h-7 w-7" />
          </div>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#22C55E]">
              Diagnóstico gratuito
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#F9FAFB] sm:text-4xl lg:text-5xl">
              ¿Querés ordenar tu empresa con un sistema simple?
            </h2>

            <p className="mt-5 text-base leading-8 text-[#CBD5E1] sm:text-lg">
              Pedí un diagnóstico gratuito y te mostramos qué solución puede
              servir para tu negocio según cómo trabajás hoy.
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                href={getWhatsappLink()}
                variant="whatsapp"
                className="w-full sm:w-auto"
              >
                Pedir diagnóstico por WhatsApp
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-[#1E293B] bg-[#111827] p-5 sm:p-6">
            <p className="text-sm font-medium text-[#F9FAFB]">
              Mensaje sugerido:
            </p>

            <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
              “Hola Agustín, quiero pedir un diagnóstico gratis para mi empresa.
              Me interesa ordenar ventas, stock, presupuestos u operaciones.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}