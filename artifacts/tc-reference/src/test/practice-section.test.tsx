import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PracticeSection } from "../components/card-detail/practice-section";
import { CARD_DATA } from "../lib/cards";
import {
  CORE_FIRST_CARD_IDS,
  DRILL_STORAGE_KEY,
  getTodayISO,
  loadDrillState,
  type DrillState,
} from "../lib/drill-state";

const FIRST = CORE_FIRST_CARD_IDS[0];
const SECOND = CORE_FIRST_CARD_IDS[1];

function seedDrill(patch: Partial<DrillState>) {
  localStorage.setItem(
    DRILL_STORAGE_KEY,
    JSON.stringify({ ...loadDrillState(), ...patch }),
  );
}

function renderPractice(cardId: string) {
  render(
    <PracticeSection
      cardId={cardId}
      cardData={CARD_DATA[cardId]}
      setLocation={() => {}}
    />,
  );
  return within(screen.getByTestId("practice-today"));
}

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(new Date(2026, 2, 10, 9, 0));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("practice section: where the drill is", () => {
  it("shows the card and day a drill finished on today, not the next one", () => {
    seedDrill({
      pace: 3,
      cardIndex: 1,
      dayIndex: 0,
      prevCardIndex: 0,
      prevDayIndex: 2,
      lastCompletionDate: getTodayISO(),
    });
    const finished = renderPractice(FIRST);
    expect(finished.getByText("In your drill now")).toBeTruthy();
    expect(finished.getByText("Drill day 3 of 3")).toBeTruthy();
    cleanup();
    const next = renderPractice(SECOND);
    expect(next.getByText("Start with")).toBeTruthy();
  });

  it("reads a finished day past a changed pace as that pace's last day", () => {
    seedDrill({
      pace: 3,
      cardIndex: 0,
      dayIndex: 2,
      prevCardIndex: 0,
      prevDayIndex: 5,
      lastCompletionDate: getTodayISO(),
    });
    expect(renderPractice(FIRST).getByText("Drill day 3 of 3")).toBeTruthy();
  });

  it("still reads as done today after the track changes", () => {
    seedDrill({
      pace: 3,
      cardIndex: 0,
      dayIndex: 0,
      prevCardIndex: -1,
      prevDayIndex: -1,
      lastCompletionDate: getTodayISO(),
    });
    const first = renderPractice(FIRST);
    expect(first.getByText("Drill day 1 of 3")).toBeTruthy();
    expect(first.getByText(/^Done today/)).toBeTruthy();
  });

  it("uses the current place when no drill was finished today", () => {
    seedDrill({
      pace: 3,
      cardIndex: 1,
      dayIndex: 1,
      prevCardIndex: 0,
      prevDayIndex: 2,
      lastCompletionDate: "2026-03-01",
    });
    expect(renderPractice(SECOND).getByText("Drill day 2 of 3")).toBeTruthy();
    cleanup();
    expect(renderPractice(FIRST).getByText("Start with")).toBeTruthy();
  });
});
