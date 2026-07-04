import { Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";

export default function CtaSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
          <div
            className="absolute inset-0 -z-10"
            style={{ background: "linear-gradient(120deg, #0f2a1e, #062015 60%, #08130f)" }}
          />
          <div
            className="animate-aurora-a pointer-events-none absolute -right-1/4 -top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full opacity-30 blur-[100px]"
            style={{ background: "radial-gradient(circle, #a3e635, transparent 70%)" }}
          />
          <div className="absolute inset-0 -z-10 border border-white/10 rounded-3xl" />
          <h2 className="font-display text-3xl font-extrabold text-mist sm:text-4xl">Want to get involved?</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mist/60">
            We take on new volunteers at the start of every semester, and drives always need extra hands.
            Reach out and we&apos;ll point you to what&apos;s next.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={`mailto:${siteConfig.email}`} icon={Mail}>
              Email the team
            </Button>
            <Button to="/events" variant="secondary">
              See upcoming events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
