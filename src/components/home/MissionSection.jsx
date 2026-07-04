import { Target, TreePine, Recycle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/siteConfig";

const PILLARS = [
  {
    icon: TreePine,
    title: "Grow",
    body: "Plantation drives and biodiversity surveys that expand green cover on campus.",
    tone: "emerald",
  },
  {
    icon: Recycle,
    title: "Reduce",
    body: "Waste segregation, e-waste drop points, and audits that cut what leaves campus as landfill.",
    tone: "teal",
  },
  {
    icon: Target,
    title: "Measure",
    body: "Every drive is logged and tracked, so impact is a number, not a guess.",
    tone: "gold",
  },
];

const ICON_BG = {
  emerald: "bg-emerald/15 text-emerald-glow",
  teal: "bg-teal/15 text-teal",
  gold: "bg-gold/15 text-gold",
};

const CARD_HOVER = {
  emerald: "hover:border-emerald/50",
  teal: "hover:border-teal/50",
  gold: "hover:border-gold/50",
};

export default function MissionSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Why we exist" title="Our mission" description={siteConfig.mission} />

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <div className={`glass-panel h-full rounded-2xl p-6 transition-colors duration-300 ${CARD_HOVER[pillar.tone]}`}>
                <span className={`flex h-11 w-11 items-center justify-center rounded-full ${ICON_BG[pillar.tone]}`}>
                  <pillar.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-mist">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/55">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
