import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Skeleton from "@/components/ui/Skeleton";
import ProjectCard from "@/components/projects/ProjectCard";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getProjects } from "@/services/dataProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

const STATUSES = ["All", "Ongoing", "Completed", "Planned"];

export default function Projects() {
  usePageTitle("Projects");
  const { data: projects, loading } = useDataFetch(getProjects);
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (!projects) return [];
    if (filter === "All") return projects;
    return projects.filter((p) => p.status === filter);
  }, [projects, filter]);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we're building"
          title="Projects"
          description="Longer-running campus work, from proposal to measurable handover."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`field-label rounded-full border px-4 py-2 text-xs transition-colors ${
                filter === s
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/15 text-mist/60 hover:border-white/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80" />)
            : filtered.map((project, i) => (
                <Reveal key={project.id} delay={(i % 3) * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
        </div>
      </div>
    </div>
  );
}
