import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsapConfig";

// Wraps any block of content in a one-time fade+rise reveal on scroll.
// Centralizing this in one component means every section gets the same
// motion for free, and there is exactly one place to tune timing/easing.
export default function Reveal({ children, delay = 0, y = 24, className = "", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}
