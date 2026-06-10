import Image from "next/image";
import Link from "next/link";
import { getWhatsappLink } from "@/lib/whatsapp";
import { brand } from "@/lib/brand";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sectores", href: "#sectores" },
  { label: "Contacto", href: "#contacto" },
];

const solutions = [
  "Taller.Pro",
  "StockFlow",
  "CRM Lite",
  "CampoFlow",
  "RutaFlow",
];

export function Footer() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#0B1220] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link href="#inicio" className="inline-flex flex-col">
              <div className="relative h-14 w-44">
                <Image
                  src={brand.logo}
                  alt="Operia - Sistemas simples para operar mejor"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#CBD5E1]">
              Implementamos sistemas simples para PyMEs que necesitan ordenar
              ventas, stock, presupuestos, logística, agro y operaciones sin
              depender de Excel, papel o WhatsApp.
            </p>

            <Link
              href={getWhatsappLink()}
              className="mt-6 inline-flex rounded-full bg-[#22C55E] px-5 py-3 text-sm font-semibold text-[#0B1220] transition hover:bg-green-400"
            >
              Pedir diagnóstico
            </Link>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#F9FAFB]">Navegación</p>

            <div className="mt-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#CBD5E1] transition hover:text-[#F9FAFB]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#F9FAFB]">Soluciones</p>

            <div className="mt-4 flex flex-col gap-3">
              {solutions.map((solution) => (
                <Link
                  key={solution}
                  href="#soluciones"
                  className="text-sm text-[#CBD5E1] transition hover:text-[#F9FAFB]"
                >
                  {solution}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#1E293B] pt-6 text-sm text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Operia. Todos los derechos reservados.</p>

          <p>Software práctico para empresas reales.</p>
        </div>
      </div>
    </footer>
  );
}