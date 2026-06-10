import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "whatsapp";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[#2563EB] text-white hover:bg-blue-500 border border-blue-500/40",
  secondary:
    "bg-transparent text-[#F9FAFB] hover:bg-white/5 border border-[#1E293B]",
  whatsapp:
    "bg-[#22C55E] text-[#0B1220] hover:bg-green-400 border border-green-400/40 font-semibold",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}