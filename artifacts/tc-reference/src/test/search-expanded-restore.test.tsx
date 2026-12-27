// "Show more" survives opening a result and coming back: the screen reports
// the expanded group when a result opens, the history entry keeps it, and a
// returning screen starts expanded. Runs on the real catalogue.
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { SearchScreen } from "../components/search/search-screen";
import {
  savedSearchExpanded,
  searchEntryState,
} from "../components/search/search-nav";
import { preloadSearchIndex } from "../lib/search-index";

const onLeave = vi.fn();

async function settle() {
  for (let i = 0; i < 10; i++)
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
}

function renderScreen(initialExpanded = false) {
  render(
    <SearchScreen
      query="feel"
      onQueryChange={() => {}}
      kind="techniques"
      onKindChange={() => {}}
      category={null}
      onCancel={() => {}}
      onLeave={onLeave}
      initialExpanded={initialExpanded}
    />,
  );
}

function openFirstTechnique() {
  const link = screen.getAllByTestId(/^search-technique-/)[0];
  link.addEventListener("click", (e) => e.preventDefault());
  fireEvent.click(link);
}

beforeAll(async () => {
  await preloadSearchIndex();
});

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  window.history.replaceState(null, "", "/search");
});

describe("search: show more across a result and back", () => {
  it("reports the expanded group when a result opens", async () => {
    renderScreen();
    await settle();
    const folded = screen.getAllByTestId(/^search-technique-/).length;
    fireEvent.click(screen.getByTestId("search-show-more"));
    expect(screen.getAllByTestId(/^search-technique-/).length).toBeGreaterThan(
      folded,
    );
    openFirstTechnique();
    expect(onLeave).toHaveBeenCalledWith(0, true);
  });

  it("reports a folded group without the expanded flag", async () => {
    renderScreen();
    await settle();
    openFirstTechnique();
    expect(onLeave).toHaveBeenCalledWith(0);
  });

  it("starts expanded when returning to an expanded search", async () => {
    renderScreen(true);
    await settle();
    expect(screen.queryByTestId("search-show-more")).not.toBeInTheDocument();
    openFirstTechnique();
    expect(onLeave).toHaveBeenCalledWith(0, true);
  });

  it("keeps the expanded flag in the history entry", () => {
    expect(savedSearchExpanded()).toBe(false);
    window.history.replaceState(searchEntryState(120, true), "", "/search");
    expect(savedSearchExpanded()).toBe(true);
    window.history.replaceState(searchEntryState(120), "", "/search");
    expect(savedSearchExpanded()).toBe(false);
  });
});
