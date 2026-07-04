import { Award } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/ui/Reveal";

const TONE_BY_LEVEL = { College: "emerald", State: "teal", National: "gold" };

// Deliberately single-column (not alternating left/right) — a timeline
// that alternates sides is a common source of overlap on narrow screens,
// and this reads just as clearly on desktop.
//
// The marker + connecting line use a flex row with a stretched marker
// column, not absolutely-positioned pixel offsets — that keeps the dot
// correctly centered on the line at any content height.
export default function AchievementTimeline({ achievements }) {
  return (
    <div className="flex flex-col" role="list">
      {achievements.map((item, i) => {
        const isLast = i === achievements.length - 1;
        return (
          <Reveal key={item.id} delay={i * 0.06} role="listitem">
            <div className="flex gap-5 sm:gap-6">
              <div className="flex flex-col items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald to-teal text-void-deep">
                  <Award size={16} aria-hidden="true" />
                </span>
                {!isLast ? <span className="mt-2 w-px flex-1 bg-white/10" /> : null}
              </div>
              <div className={isLast ? "pb-1" : "pb-10"}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="font-mono text-sm text-gold">{item.year}</span>
                  <Badge tone={TONE_BY_LEVEL[item.level]}>{item.level}</Badge>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-mist">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist/55">{item.description}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
