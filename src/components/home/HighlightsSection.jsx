import { Calendar, MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import Button from "@/components/ui/Button";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getEvents, getProjects } from "@/services/dataProvider";

const dateFormatter = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function HighlightsSection() {
  const { data: events, loading: eventsLoading } = useDataFetch(getEvents);
  const { data: projects, loading: projectsLoading } = useDataFetch(getProjects);

  const nextEvent = events?.find((e) => e.status === "upcoming");
  const featuredProject = projects?.find((p) => p.status === "Ongoing");

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Right now" title="What's active" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass-panel flex h-full flex-col rounded-2xl p-7 transition-colors duration-300 hover:border-emerald/50">
              <div className="flex items-center justify-between">
                <Badge tone="emerald">Next event</Badge>
                <Calendar size={18} className="text-mist/40" aria-hidden="true" />
              </div>
              {eventsLoading || !nextEvent ? (
                <div className="mt-5 flex flex-col gap-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                <>
                  <h3 className="mt-5 font-display text-2xl font-bold text-mist">{nextEvent.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist/55">{nextEvent.description}</p>
                  <div className="mt-5 flex flex-wrap gap-4 text-xs text-mist/50">
                    <span className="field-label inline-flex items-center gap-1.5">
                      <Calendar size={13} aria-hidden="true" /> {dateFormatter.format(new Date(nextEvent.date))}
                    </span>
                    <span className="field-label inline-flex items-center gap-1.5">
                      <MapPin size={13} aria-hidden="true" /> {nextEvent.location}
                    </span>
                  </div>
                  <Button to="/events" variant="ghost" icon={ArrowUpRight} className="mt-6 self-start !px-0 !py-0 text-emerald-glow">
                    See all events
                  </Button>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass-panel flex h-full flex-col rounded-2xl p-7 transition-colors duration-300 hover:border-gold/50">
              <div className="flex items-center justify-between">
                <Badge tone="gold">Featured project</Badge>
                <Sparkles size={18} className="text-mist/40" aria-hidden="true" />
              </div>
              {projectsLoading || !featuredProject ? (
                <div className="mt-5 flex flex-col gap-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                <>
                  <h3 className="mt-5 font-display text-2xl font-bold text-mist">{featuredProject.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist/55">{featuredProject.description}</p>
                  <p className="field-label mt-5 text-xs text-gold">{featuredProject.impact}</p>
                  <Button to="/projects" variant="ghost" icon={ArrowUpRight} className="mt-6 self-start !px-0 !py-0 text-emerald-glow">
                    See all projects
                  </Button>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
