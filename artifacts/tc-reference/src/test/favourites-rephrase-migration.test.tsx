import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { TC029 } from "../lib/cards/TC029";
import { FavouritesProvider, useFavourites } from "../lib/favourites-context";
import { REPHRASED } from "../lib/rephrased-phrases";

// The reworded-line map loads lazily after first paint. Someone who saved a
// line before it was reworded should see the new wording once it arrives,
// the migrated text should be written back to storage, and a line saved
// while the map is still loading must not be lost or duplicated.

const KEY = "tc_favourites";
const OLD = "I'll stop there rather than over-explain.";
const NEW = "I'll leave it there for your take.";
const ADDED = "That's the short version. What's your read?";

function saved(text: string) {
  return {
    cardId: "TC029",
    cardTitle: "Strategic silence",
    groupLabel: "Lines",
    text,
  };
}

function SavedTexts() {
  const { state, togglePhrase } = useFavourites();
  return (
    <>
      <ul>
        {state.phrases.map((p) => (
          <li key={`${p.cardId}:${p.text}`}>{p.text}</li>
        ))}
      </ul>
      <button type="button" onClick={() => togglePhrase(saved(ADDED))}>
        save another
      </button>
      <button type="button" onClick={() => togglePhrase(saved(NEW))}>
        save new wording
      </button>
    </>
  );
}

function storedTexts(): string[] {
  const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as {
    phrases: { text: string }[];
  };
  return raw.phrases.map((p) => p.text);
}

function seed(...texts: string[]) {
  localStorage.setItem(
    KEY,
    JSON.stringify({ cardIds: [], phrases: texts.map(saved) }),
  );
}

function renderProvider() {
  return render(
    <FavouritesProvider>
      <SavedTexts />
    </FavouritesProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe("FavouritesProvider reworded-line migration", () => {
  it("uses a live map entry whose new wording is on the card today", () => {
    expect(REPHRASED.TC029?.[OLD]).toBe(NEW);
    const saveable = [
      ...TC029.phraseBank.flatMap((g) => g.phrases),
      ...TC029.ladder.map((r) => r.best),
      ...TC029.scenarios.map((s) => s.phrase),
      ...(TC029.recoveryPhrases ?? []),
    ];
    expect(saveable).toContain(NEW);
    expect(saveable).toContain(ADDED);
    expect(saveable).not.toContain(OLD);
  });

  it("swaps a saved old line for its new wording after the map loads", async () => {
    seed(OLD);
    renderProvider();

    expect(await screen.findByText(NEW)).toBeInTheDocument();
    expect(screen.queryByText(OLD)).toBeNull();
    expect(storedTexts()).toEqual([NEW]);
  });

  it("keeps a line saved while the map loads, without duplicates", async () => {
    seed(OLD);
    renderProvider();
    // Both toggles land before the lazy chunk resolves.
    fireEvent.click(screen.getByRole("button", { name: "save another" }));
    fireEvent.click(screen.getByRole("button", { name: "save new wording" }));

    expect(await screen.findByText(ADDED)).toBeInTheDocument();
    await act(async () => {});
    expect(screen.getAllByText(NEW)).toHaveLength(1);
    expect(screen.queryByText(OLD)).toBeNull();
    expect(storedTexts()).toEqual([NEW, ADDED]);
  });

  it("leaves storage untouched when nothing is saved", () => {
    renderProvider();
    expect(localStorage.getItem(KEY)).toBeNull();
  });
});
