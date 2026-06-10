import { LucideIcon } from "lucide-react";

type ProblemCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function ProblemCard({
  icon: Icon,
  title,
  description,
}: ProblemCardProps) {
  return (
    <article className="group rounded-2xl border border-[#1E293B] bg-[#111827] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/70 hover:bg-[#111827]/80 sm:p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E293B] bg-[#0B1220] text-[#60A5FA] transition group-hover:border-[#2563EB]/70 group-hover:text-[#93C5FD]">
        <Icon className="h-5 w-5" />
      </div>

      <h3 className="text-lg font-semibold text-[#F9FAFB]">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-[#CBD5E1]">{description}</p>
    </article>
  );
}
