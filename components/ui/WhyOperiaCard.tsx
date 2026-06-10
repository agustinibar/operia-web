import { LucideIcon } from "lucide-react";

type WhyOperiaCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function WhyOperiaCard({
  icon: Icon,
  title,
  description,
}: WhyOperiaCardProps) {
  return (
    <article className="group rounded-3xl border border-[#1E293B] bg-[#111827] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/70 sm:p-6">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E293B] bg-[#0B1220] text-[#60A5FA] transition group-hover:border-[#2563EB]/70 group-hover:text-[#93C5FD]">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="text-xl font-semibold text-[#F9FAFB]">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">{description}</p>
    </article>
  );
}