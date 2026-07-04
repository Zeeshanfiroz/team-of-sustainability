import { Recycle, Zap } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Badge from "@/components/ui/Badge";

const TONE_BY_STATUS = { Ongoing: "emerald", Completed: "teal", Planned: "neutral" };

export default function ProjectCard({ project }) {
  return (
    <div className="glass-panel flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-emerald/40">
      <PlaceholderImage seed={project.id} icon={Recycle} label={project.tags[0]} className="rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        <Badge tone={TONE_BY_STATUS[project.status]}>{project.status}</Badge>
        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-mist">{project.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-mist/55">{project.description}</p>
        <p className="field-label mt-5 inline-flex items-center gap-1.5 text-xs text-gold">
          <Zap size={13} aria-hidden="true" /> {project.impact}
        </p>
      </div>
    </div>
  );
}
