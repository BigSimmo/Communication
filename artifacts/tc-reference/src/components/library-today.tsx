import { useState } from "react";
import { Dumbbell, History } from "lucide-react";
import { LIBRARY_CATEGORIES } from "@/lib/data";
import {
  drillCardId,
  getDueCardsCount,
  isCompletedToday,
  isStreakActive,
  loadDrillState,
} from "@/lib/drill-state";
import { readRecentCards } from "@/lib/recent-cards";
import { HomeRow } from "@/components/library/home-row";
import { StartHereShelf } from "@/components/library/start-here-shelf";

const CARD_TITLES: Record<string, string> = Object.fromEntries(
  Object.values(LIBRARY_CATEGORIES)
    .flat()
    .map((c) => [c.id, c.title]),
);

// The one "next steps" card at the top of the Library: Start here, the daily
// drill and the last card opened, as divided rows.
export function LibraryToday() {
  // Read once per visit; the Library remounts on every return to it.
  const [snapshot] = useState(() => {
    const drill = loadDrillState();
    const done = isCompletedToday(drill);
    const streak = isStreakActive(drill) ? drill.streak : 0;
    const nextCard = drillCardId(drill, drill.cardIndex);
    return {
      done,
      streak,
      due: getDueCardsCount(),
      nextTitle: CARD_TITLES[nextCard] ?? nextCard,
      day: drill.dayIndex + 1,
      recent: readRecentCards()[0] ?? null,
    };
  });
  const drillEyebrow = snapshot.done
    ? `Done today${snapshot.streak > 0 ? `, ${snapshot.streak} day streak` : ""}`
    : snapshot.streak > 0
      ? `Daily drill, ${snapshot.streak} day streak`
      : `Daily drill, day ${snapshot.day} of 7`;
  const drillTitle = snapshot.done
    ? snapshot.due > 0
      ? `${snapshot.due} card${snapshot.due === 1 ? "" : "s"} due for review`
      : "Come back tomorrow"
    : snapshot.nextTitle;

  return (
    <section
      aria-label="Today"
      className="overflow-hidden rounded-2xl bg-[var(--surface-card)] divide-y divide-[var(--fg-07)]"
      style={{
        border: "1px solid var(--fg-07)",
        boxShadow: "var(--shadow-card)",
      }}
      data-testid="library-today"
    >
      <StartHereShelf />
      <HomeRow
        href="/drill"
        testId="library-today-drill"
        icon={<Dumbbell className="w-4 h-4" />}
        eyebrow={drillEyebrow}
        title={drillTitle}
      />
      {snapshot.recent && (
        <HomeRow
          href={`/card/${snapshot.recent}`}
          testId="library-today-recent"
          icon={<History className="w-4 h-4" />}
          eyebrow="Pick up where you left off"
          title={CARD_TITLES[snapshot.recent] ?? snapshot.recent}
        />
      )}
    </section>
  );
}
