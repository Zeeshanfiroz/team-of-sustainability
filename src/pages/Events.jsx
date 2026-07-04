import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Skeleton from "@/components/ui/Skeleton";
import EventCard from "@/components/events/EventCard";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getEvents } from "@/services/dataProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
];

export default function Events() {
  usePageTitle("Events");
  const { data: events, loading } = useDataFetch(getEvents);
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (!events) return [];
    if (filter === "all") return events;
    return events.filter((e) => e.status === filter);
  }, [events, filter]);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="What's happening"
          title="Events"
          description="Drives, workshops, and talks — logged as they happen, upcoming ones first."
        />

        <div className="mt-10 flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`field-label rounded-full border px-4 py-2 text-xs transition-colors ${
                filter === f.id
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/15 text-mist/60 hover:border-white/30"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80" />)
            : filtered.map((event, i) => (
                <Reveal key={event.id} delay={(i % 3) * 0.08}>
                  <EventCard event={event} />
                </Reveal>
              ))}
        </div>

        {!loading && filtered.length === 0 ? (
          <p className="mt-10 text-center text-mist/50">No events in this filter yet.</p>
        ) : null}
      </div>
    </div>
  );
}
