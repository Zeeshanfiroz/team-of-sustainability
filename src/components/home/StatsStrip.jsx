import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsapConfig";
import { siteConfig } from "@/data/siteConfig";

export default function StatsStrip() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray(".stat-value");
      counters.forEach((el) => {
        const end = Number(el.dataset.value);
        if (prefersReduced) {
          el.textContent = end.toLocaleString();
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString();
          },
        });
      });

      gsap.from(".stat-card", {
        opacity: 0,
        y: 24,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 lg:px-8 md:grid-cols-4">
        {siteConfig.stats.map((stat) => (
          <div key={stat.id} className="stat-card glass-panel rounded-2xl px-5 py-7 text-center">
            <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
              <span className="stat-value" data-value={stat.value}>
                0
              </span>
              {stat.suffix}
            </div>
            <div className="field-label mt-2 text-[11px] text-mist/45">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
