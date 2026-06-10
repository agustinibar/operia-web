import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { WhyOperiaSection } from "@/components/sections/WhyOperiaSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1220]">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionsSection />
      <ProcessSection />
      <SectorsSection />
      <WhyOperiaSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}