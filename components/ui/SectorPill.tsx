type SectorPillProps = {
  name: string;
};

export function SectorPill({ name }: SectorPillProps) {
  return (
    <span className="inline-flex rounded-full border border-[#1E293B] bg-[#111827] px-4 py-2 text-sm text-[#CBD5E1] transition duration-300 hover:border-[#2563EB]/70 hover:bg-[#2563EB]/10 hover:text-[#F9FAFB]">
      {name}
    </span>
  );
}