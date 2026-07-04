import { useEffect, useRef, lazy, Suspense } from "react";
import { ArrowRight, Leaf } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import { gsap } from "@/lib/gsapConfig";

// Three.js (~150KB+) only ever loads when the hero actually mounts,
// instead of sitting in the main bundle for every page and every visitor.
const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (prefersReduced) {
        tl.set([".hero-eyebrow", ".hero-line", ".hero-desc", ".hero-cta", ".hero-visual"], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      } else {
        tl.from(".hero-eyebrow", { opacity: 0, y: 16, duration: 0.6 })
          .from(".hero-line", { opacity: 0, y: 34, stagger: 0.12, duration: 0.85 }, "-=0.3")
          .from(".hero-desc", { opacity: 0, y: 16, duration: 0.6 }, "-=0.45")
          .from(".hero-cta", { opacity: 0, y: 16, duration: 0.5, stagger: 0.1 }, "-=0.35")
          .from(".hero-visual", { opacity: 0, scale: 0.9, duration: 1.1 }, "-=0.85");
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
      {/* Drifting aurora mesh — pure CSS, GPU-cheap (animates transform only) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="animate-aurora-a absolute -left-1/4 -top-1/4 h-[38rem] w-[38rem] rounded-full opacity-30 blur-[110px]"
          style={{ background: "radial-gradient(circle, #34d399, transparent 70%)" }}
        />
        <div
          className="animate-aurora-b absolute -right-1/4 top-0 h-[34rem] w-[34rem] rounded-full opacity-25 blur-[110px]"
          style={{ background: "radial-gradient(circle, #2dd4bf, transparent 70%)" }}
        />
        <div
          className="animate-aurora-c absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full opacity-20 blur-[110px]"
          style={{ background: "radial-gradient(circle, #a3e635, transparent 70%)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="hero-eyebrow field-label glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-emerald-glow">
              <Leaf size={13} aria-hidden="true" /> Field log — est. {siteConfig.foundedYear}
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-mist sm:text-6xl lg:text-[4rem]">
              <span className="hero-line block">Building a</span>
              <span className="hero-line text-gradient block">greener campus,</span>
              <span className="hero-line block">together.</span>
            </h1>
            <p className="hero-desc mt-6 max-w-xl text-base leading-relaxed text-mist/60 sm:text-lg">
              {siteConfig.tagline} We&apos;re {siteConfig.name}, the student sustainability club turning
              awareness into action at {siteConfig.institution}.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/projects" icon={ArrowRight} className="hero-cta">
                Explore projects
              </Button>
              <Button to="/team" variant="secondary" className="hero-cta">
                Meet the team
              </Button>
            </div>
          </div>
          <div className="hero-visual relative h-80 sm:h-[26rem] lg:h-[34rem]">
            <div
              className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-40 blur-[90px]"
              style={{ background: "radial-gradient(circle, #34d399, transparent 65%)" }}
            />
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
