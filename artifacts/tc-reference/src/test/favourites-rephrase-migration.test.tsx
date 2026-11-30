import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { FavouritesProvider, useFavourites } from "../lib/favourites-context";

// The reworded-line map loads lazily after first paint. Someone who saved a
// line before it was reworded should see the new wording once it arrives,
// and the migrated text should be written back to storage.

const KEY = "tc_favourites";

function SavedTexts() {
  const { state } = useFavourites();
  return (
    <ul>
      {state.phrases.map((p) => (
        <li key={`${p.cardId}:${p.text}`}>{p.text}</li>
      ))}
    </ul>
  );
}

function storedTexts(): string[] {
  const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as {
    phrases: { text: string }[];
  };
  return raw.phrases.map((p) => p.text);
}

beforeEach(() => {
  localStorage.clear();
});

describe("FavouritesProvider reworded-line migration", () => {
  it("swaps a saved old line for its new wording after the map loads", async () => {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        cardIds: [],
        phrases: [
          {
            cardId: "TC028",
            cardTitle: "Warm vocal baseline",
            groupLabel: "Openers",
            text: "Let me think for a second.",
          },
        ],
      }),
    );

    render(
      <FavouritesProvider>
        <SavedTexts />
      </FavouritesProvider>,
    );

    expect(
      await screen.findByText("Let me take a second with that."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Let me think for a second.")).toBeNull();
    expect(storedTexts()).toEqual(["Let me take a second with that."]);
  });

  it("leaves storage untouched when nothing is saved", () => {
    render(
      <FavouritesProvider>
        <SavedTexts />
      </FavouritesProvider>,
    );
    expect(localStorage.getItem(KEY)).toBeNull();
  });
});
