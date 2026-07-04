import { ArrowUpRight } from "lucide-react";
import Avatar from "@/components/ui/Avatar";

const SOCIAL_LABELS = { linkedin: "LinkedIn", instagram: "Instagram", github: "GitHub", email: "Email" };

export default function TeamCard({ member }) {
  const socialEntries = Object.entries(member.socials || {});

  return (
    <div className="glass-panel flex h-full flex-col items-start rounded-2xl p-6 transition-colors duration-300 hover:border-emerald/40">
      <Avatar name={member.name} size={56} />
      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-mist">{member.name}</h3>
      <p className="field-label mt-1 text-xs text-gold">{member.role}</p>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist/55">{member.bio}</p>
      {socialEntries.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {socialEntries.map(([key, href]) => (
            <a
              key={key}
              href={href}
              className="inline-flex items-center gap-1 text-xs text-mist/50 hover:text-emerald-glow"
            >
              {SOCIAL_LABELS[key] || key}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
