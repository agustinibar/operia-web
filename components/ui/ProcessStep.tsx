type ProcessStepProps = {
  number: string;
  title: string;
  description: string;
};

export function ProcessStep({
  number,
  title,
  description,
}: ProcessStepProps) {
  return (
    <article className="relative rounded-3xl border border-[#1E293B] bg-[#111827] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2563EB]/70 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="text-4xl font-semibold tracking-tight text-[#2563EB] sm:text-5xl">
          {number}
        </span>

        <span className="h-px flex-1 bg-[#1E293B]" />
      </div>

      <h3 className="text-xl font-semibold text-[#F9FAFB]">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">{description}</p>
    </article>
  );
}