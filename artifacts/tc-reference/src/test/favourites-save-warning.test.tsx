import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FavouritesSaveWarning } from "../components/favourites-save-warning";
import { FavouritesProvider, useFavourites } from "../lib/favourites-context";

function Toggle() {
  const { toggleCard } = useFavourites();
  return <button onClick={() => toggleCard("invented-card")}>Toggle</button>;
}

const press = () =>
  act(async () => {
    fireEvent.click(screen.getByText("Toggle"));
  });

describe("favourites save warning", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("says so when the browser refuses to save, and clears once it saves", async () => {
    render(
      <FavouritesProvider>
        <Toggle />
        <FavouritesSaveWarning />
      </FavouritesProvider>,
    );
    expect(screen.queryByRole("alert")).toBeNull();

    const refuse = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new DOMException("full", "QuotaExceededError");
      });
    await press();
    expect(screen.getByRole("alert").textContent).toContain(
      "couldn't be saved",
    );

    refuse.mockRestore();
    await press();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
