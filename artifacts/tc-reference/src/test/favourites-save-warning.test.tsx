import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToastStack } from "../components/toast-stack";
import { FavouritesProvider, useFavourites } from "../lib/favourites-context";

function Toggle() {
  const { toggleCard } = useFavourites();
  return <button onClick={() => toggleCard("invented-card")}>Toggle</button>;
}

const press = () =>
  act(async () => {
    fireEvent.click(screen.getByText("Toggle"));
  });

vi.mock("../lib/sw-update", () => ({
  useUpdateAvailable: () => true,
  applyUpdate: () => {},
}));

describe("favourites save warning", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("says so when the browser refuses to save, and clears once it saves", async () => {
    render(
      <FavouritesProvider>
        <Toggle />
        <ToastStack />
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

  it("stacks with the update toast, can be dismissed, and returns on the next refusal", async () => {
    render(
      <FavouritesProvider>
        <Toggle />
        <ToastStack />
      </FavouritesProvider>,
    );
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("full", "QuotaExceededError");
    });
    await press();

    // Both sit in the flow of one fixed column, so neither covers the other.
    for (const id of ["update-toast", "favourites-save-warning"]) {
      const card = screen.getByTestId(id);
      expect(card.parentElement).toBe(screen.getByTestId("toast-stack"));
      expect(card.classList.contains("fixed")).toBe(false);
    }

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByTestId("update-toast")).toBeTruthy();

    await press();
    expect(screen.getByRole("alert")).toBeTruthy();
  });
});
