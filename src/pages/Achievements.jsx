import SectionHeading from "@/components/ui/SectionHeading";
import Skeleton from "@/components/ui/Skeleton";
import AchievementTimeline from "@/components/achievements/AchievementTimeline";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getAchievements } from "@/services/dataProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Achievements() {
  usePageTitle("Achievements");
  const { data: achievements, loading } = useDataFetch(getAchievements);
  const sorted = achievements ? [...achievements].sort((a, b) => b.year - a.year) : [];

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="On the record"
          title="Achievements"
          description="Recognition earned along the way — most recent first."
        />

        <div className="mt-14">
          {loading ? (
            <div className="flex flex-col gap-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : (
            <AchievementTimeline achievements={sorted} />
          )}
        </div>
      </div>
    </div>
  );
}
