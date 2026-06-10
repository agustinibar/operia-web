import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getWhatsappLink } from "@/lib/whatsapp";
import { brand } from "@/lib/brand";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Proceso", href: "#proceso" },
  { label: "Sectores", href: "#sectores" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1E293B]/80 bg-[#0B1220]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="#inicio" className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
            <Image
              src={brand.icon}
              alt="Ícono de Operia"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-[#F9FAFB]">
              {brand.name}
            </span>
            <span className="hidden text-xs text-[#CBD5E1] sm:block">
              {brand.claim}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#CBD5E1] transition hover:text-[#F9FAFB]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={getWhatsappLink()} variant="whatsapp">
            Pedir diagnóstico
          </Button>
        </div>

        <div className="md:hidden">
          <Button
            href={getWhatsappLink()}
            variant="whatsapp"
            className="px-4 py-2"
          >
            Diagnóstico
          </Button>
        </div>
      </div>
    </header>
  );
}