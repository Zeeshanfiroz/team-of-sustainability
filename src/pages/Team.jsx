import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Skeleton from "@/components/ui/Skeleton";
import TeamCard from "@/components/team/TeamCard";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getTeamMembers } from "@/services/dataProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

const GROUP_ORDER = ["Faculty", "Core Team", "Team Lead", "Volunteer"];
const GROUP_LABEL = {
  Faculty: "Faculty coordinator",
  "Core Team": "Core team",
  "Team Lead": "Team leads",
  Volunteer: "Volunteers",
};

export default function Team() {
  usePageTitle("Team");
  const { data: team, loading } = useDataFetch(getTeamMembers);

  const grouped = GROUP_ORDER.map((category) => ({
    category,
    members: (team || []).filter((m) => m.category === category),
  })).filter((group) => group.members.length > 0);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who's behind it"
          title="Team"
          description="The people planning, building, and showing up for every drive."
        />

        {loading ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        ) : (
          grouped.map((group) => (
            <div key={group.category} className="mt-14 first:mt-14">
              <h3 className="field-label text-xs text-mist/40">{GROUP_LABEL[group.category]}</h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.members.map((member, i) => (
                  <Reveal key={member.id} delay={(i % 4) * 0.06}>
                    <TeamCard member={member} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
