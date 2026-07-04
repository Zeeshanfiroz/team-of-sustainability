import { Calendar, MapPin } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Badge from "@/components/ui/Badge";

const dateFormatter = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

const TONE_BY_STATUS = { upcoming: "emerald", past: "neutral" };

export default function EventCard({ event }) {
  return (
    <div className="glass-panel flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-emerald/40">
      <PlaceholderImage seed={event.id} icon={Calendar} label={event.category} className="rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={TONE_BY_STATUS[event.status]}>{event.status === "upcoming" ? "Upcoming" : "Past"}</Badge>
          <Badge tone="teal">{event.category}</Badge>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-mist">{event.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mist/55">{event.description}</p>
        <div className="mt-5 flex flex-col gap-2 text-xs text-mist/45">
          <span className="field-label inline-flex items-center gap-1.5">
            <Calendar size={13} aria-hidden="true" /> {dateFormatter.format(new Date(event.date))}
          </span>
          <span className="field-label inline-flex items-center gap-1.5">
            <MapPin size={13} aria-hidden="true" /> {event.location}
          </span>
        </div>
      </div>
    </div>
  );
}
