import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import MissionSection from "@/components/home/MissionSection";
import HighlightsSection from "@/components/home/HighlightsSection";
import CtaSection from "@/components/home/CtaSection";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <StatsStrip />
      <MissionSection />
      <HighlightsSection />
      <CtaSection />
    </>
  );
}
