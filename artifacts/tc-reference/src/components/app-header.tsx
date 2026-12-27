import { useCallback, useLayoutEffect, useState, lazy, Suspense } from "react";
import { Link, useLocation } from "wouter";
import {
  Search,
  ChevronLeft,
  Zap,
  Heart,
  Sun,
  Moon,
  Settings,
  SlidersHorizontal,
  BookOpen,
  FileText,
} from "lucide-react";
import { useNav } from "@/lib/nav-context";
import { useQuickMode } from "@/lib/quick-mode";
import { useFavourites } from "@/lib/favourites-context";
import { useTheme } from "@/lib/theme";
import { usePdf } from "@/lib/pdf-context";
import { LIBRARY_CATEGORIES } from "@/lib/data";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { useHeaderTitleShown } from "@/lib/page-title";
// Lazily loaded — global search builds its cached aggregate index only after a
// user enters a query.
const SearchModal = lazy(() =>
  import("@/components/search-modal").then((m) => ({ default: m.SearchModal })),
);

// Lazy too, so the sheet and its sections stay out of the first load.
const SettingsSheet = lazy(() =>
  import("@/components/settings-sheet").then((m) => ({
    default: m.SettingsSheet,
  })),
);

const CARD_META: Record<string, { cardTitle: string; cardCategory: string }> =
  {};
for (const [category, cards] of Object.entries(LIBRARY_CATEGORIES)) {
  for (const card of cards) {
    CARD_META[card.id] = { cardTitle: card.title, cardCategory: category };
  }
}

// Header title per top-level route. The Library keeps the brand name; other
// pages name themselves so the header always says where you are.
const PAGE_TITLES: Record<string, string> = {
  "/": "Library",
  "/help": "Help me right now",
  "/phrases": "Phrase Bank",
  "/drill": "Daily Drill",
  "/favourites": "Saved",
  "/playbooks": "Playbooks",
  "/start": "Start here",
  "/search": "Search",
};

// Header actions share one quiet style. "brand" tints the icon amber for the
// primary tool (Quick) and saved state; "active" marks an open panel.
function HeaderIconButton({
  label,
  children,
  active = false,
  tone = "default",
  testId,
  expanded,
  controls,
  searchToggle = false,
  onClick,
  className = "inline-flex",
}: {
  label: string;
  children: React.ReactNode;
  active?: boolean;
  tone?: "default" | "brand";
  testId?: string;
  expanded?: boolean;
  controls?: string;
  searchToggle?: boolean;
  onClick: () => void;
  className?: string;
}) {
  const lit = active || tone === "brand";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-pressed={expanded === undefined && active ? true : undefined}
      data-search-toggle={searchToggle ? "true" : undefined}
      data-testid={testId}
      className={`card-header-action h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-all duration-150 active:scale-95 ${className}`}
      style={{
        background: active
          ? "color-mix(in srgb, var(--brand) 18%, transparent)"
          : lit
            ? "color-mix(in srgb, var(--brand) 9%, transparent)"
            : "var(--fg-05)",
        border: `1px solid ${
          active
            ? "color-mix(in srgb, var(--brand) 45%, transparent)"
            : lit
              ? "color-mix(in srgb, var(--brand) 22%, transparent)"
              : "var(--fg-08)"
        }`,
        color: lit ? "var(--brand-text)" : "var(--fg-60)",
      }}
    >
      {children}
    </button>
  );
}

export function AppHeader() {
  const [location] = useLocation();
  const {
    searchOpen,
    closeSearch,
    toggleSearch,
    headerDetailsOpen,
    toggleHeaderDetails,
    searchQuery,
    setSearchQuery,
  } = useNav();
  const { isOpen: quickOpen, setIsOpen } = useQuickMode();
  const { pdfUrl, pdfOpen, setPdfOpen } = usePdf();
  const { isCardFav, toggleCard } = useFavourites();
  const { theme, toggle } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);
  // Slides away while scrolling down, returns on the first deliberate
  // scroll up or near the top. The shared hook clamps iOS
  // overscroll so rubber banding can't make the header flicker.
  const scrollingDown = useScrollDirection(56, 10, location) === "down";
  // iOS large-title pattern: while the page's own big title is on screen the
  // header leaves the name out, then fades it in once that title scrolls
  // away. Pages without one (the Library) keep the header title throughout.
  const { hasPageTitle, shown: titleShown } = useHeaderTitleShown();
  const titleFade: React.CSSProperties = {
    opacity: titleShown ? 1 : 0,
    transform: titleShown ? "none" : "translateY(4px)",
    transition: "opacity 180ms ease, transform 180ms ease",
  };

  const cardId = location.startsWith("/card/")
    ? location.replace("/card/", "").split("?")[0]
    : null;
  const mode: "library" | "card" = cardId !== null ? "card" : "library";
  // The brand title is only the page heading on the Library route itself;
  // other pages (Phrases, Drill, Favourites) provide their own h1.
  const TitleTag: "h1" | "p" = location === "/" ? "h1" : "p";
  const cardMeta = cardId ? (CARD_META[cardId] ?? null) : null;

  // The bar keeps one fixed height and slides out of view while reading, so
  // the page never reflows under the reader. It stays put while a panel it
  // controls is open, or while keyboard focus is inside it.
  const [focusWithin, setFocusWithin] = useState(false);
  const hidden =
    scrollingDown && !searchOpen && !quickOpen && !pdfOpen && !focusWithin;
  const headerHeight = 52;

  // A layout effect, so the bars below start moving in the same frame as the
  // header rather than one frame behind it.
  useLayoutEffect(() => {
    // Includes the top safe-area inset so sticky elements offset by this var
    // sit flush below the header when it extends under the status bar
    // (standalone PWA with viewport-fit=cover; env() is 0px elsewhere).
    // While hidden, sticky sub-bars move up to sit under the status bar.
    document.documentElement.style.setProperty(
      "--app-header-height",
      hidden
        ? "env(safe-area-inset-top, 0px)"
        : `calc(${headerHeight}px + env(safe-area-inset-top, 0px))`,
    );
  }, [hidden]);

  const isLibraryRoute = location === "/";
  const pageTitle =
    PAGE_TITLES[location.replace(/^\/help\/.*/, "/help")] ?? "Page not found";

  const searchButton = (testId: string) => (
    <HeaderIconButton
      label="Open smart search"
      active={searchOpen}
      expanded={searchOpen}
      testId={testId}
      searchToggle
      onClick={toggleSearch}
    >
      <Search className="w-4 h-4" aria-hidden="true" />
    </HeaderIconButton>
  );

  const quickButton = (
    <HeaderIconButton
      label="Open Quick Lookup"
      testId="button-quick"
      tone="brand"
      active={quickOpen}
      onClick={() => setIsOpen(true)}
    >
      <Zap className="w-4 h-4" aria-hidden="true" />
    </HeaderIconButton>
  );

  const settingsButton = (testId: string, className?: string) => (
    <HeaderIconButton
      label="Settings"
      testId={testId}
      onClick={() => setSettingsOpen(true)}
      className={className}
    >
      <Settings className="w-4 h-4" aria-hidden="true" />
    </HeaderIconButton>
  );

  // Phones reach the theme setting from Settings; the header stays light
  const themeButton = (testId: string, className: string) => (
    <HeaderIconButton
      label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      testId={testId}
      onClick={toggle}
      className={className}
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </HeaderIconButton>
  );

  return (
    <>
      <div
        className="app-header sticky top-0 z-[var(--z-header)] flex-shrink-0"
        style={{
          background: "var(--surface-header)",
          backdropFilter: "blur(20px) saturate(1.4)",
          WebkitBackdropFilter: "blur(20px) saturate(1.4)",
          borderBottom: "1px solid var(--fg-07)",
          paddingTop: "env(safe-area-inset-top, 0px)",
          height: `calc(${headerHeight}px + env(safe-area-inset-top, 0px))`,
          // Slides up but leaves the status bar strip covered
          transform: hidden
            ? "translateY(calc(-100% + env(safe-area-inset-top, 0px)))"
            : "translateY(0)",
        }}
        data-testid="app-header"
        data-hidden={hidden}
        onFocus={() => setFocusWithin(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node))
            setFocusWithin(false);
        }}
      >
        <div
          className="flex items-center h-full [--hdr-px:12px] sm:[--hdr-px:16px] md:[--hdr-px:24px] gap-2.5 md:gap-3 min-w-0"
          style={{
            // Clear the notch in landscape (viewport-fit=cover)
            paddingLeft: "max(var(--hdr-px), var(--content-safe-left))",
            paddingRight: "max(var(--hdr-px), var(--safe-right))",
          }}
        >
          {/* ── CARD MODE ── */}
          {mode === "card" && (
            <>
              <Link
                href="/"
                aria-label="Back to Library"
                data-testid="button-back"
                className="card-header-action w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0 transition-all active:scale-95"
                style={{ background: "var(--fg-05)", color: "var(--fg-70)" }}
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </Link>
              <div className="flex-1 min-w-0 flex items-center gap-2">
                {/* The ID tag gives way to the title on narrow phones */}
                {cardMeta && (
                  <span
                    className="hidden sm:inline text-[0.8125rem] font-bold px-1.5 py-0.5 rounded flex-shrink-0"
                    style={{
                      background: "var(--brand)",
                      color: "var(--brand-contrast)",
                    }}
                  >
                    {cardId}
                  </span>
                )}
                {/* Stays the page h1 for assistive tech; drawn only once the
                    card's own large title has scrolled away */}
                <h1
                  className="font-bold leading-tight truncate"
                  style={{
                    color: "var(--fg-90)",
                    fontSize: "0.96875rem",
                    ...titleFade,
                  }}
                  data-testid="card-title"
                  data-title-shown={titleShown}
                >
                  {cardMeta?.cardTitle ?? "Card not found"}
                </h1>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                {cardId && (
                  <HeaderIconButton
                    label={
                      isCardFav(cardId)
                        ? "Remove from favourites"
                        : "Save to favourites"
                    }
                    testId="button-fav-card"
                    tone={isCardFav(cardId) ? "brand" : "default"}
                    onClick={() => toggleCard(cardId)}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isCardFav(cardId) ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                  </HeaderIconButton>
                )}
                {pdfUrl && (
                  <HeaderIconButton
                    label="Open printable PDF"
                    testId="button-card-pdf"
                    active={pdfOpen}
                    onClick={() => setPdfOpen(true)}
                    className="inline-flex header-wide-only"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </HeaderIconButton>
                )}
                {searchButton("button-card-search")}
                {quickButton}
                {themeButton("button-theme-toggle-card", "header-desktop-only")}
                {/* No room for it beside a card title on phones */}
                {settingsButton("button-settings-card", "header-desktop-only")}
              </div>
            </>
          )}

          {/* ── SECTION MODE (Library, Playbooks, Phrases, Saved, Drill) ── */}
          {mode === "library" && (
            <div
              className="flex items-center justify-between flex-1 min-w-0 gap-2"
              data-testid="header-normal-mode"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="flex md:hidden items-center justify-center flex-shrink-0"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    background: "var(--brand)",
                    boxShadow:
                      "0 1px 4px color-mix(in srgb, var(--brand) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.3)",
                  }}
                >
                  <BookOpen
                    className="w-[15px] h-[15px]"
                    style={{ color: "var(--brand-contrast)" }}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0 leading-none">
                  {/* The app name. From md up the sidebar already carries it */}
                  <p
                    className="md:hidden text-[min(0.8125rem,3.4vw)] font-bold tracking-[0.12em] uppercase whitespace-nowrap leading-none mb-[3px]"
                    style={{
                      color: "var(--brand-text)",
                      // Centred on the icon while the page title is away
                      transform: titleShown ? "none" : "translateY(7px)",
                      transition: "transform 180ms ease",
                    }}
                    data-testid="library-subtitle"
                  >
                    TC Reference
                  </p>
                  <TitleTag
                    className="font-bold leading-none truncate"
                    style={{
                      color: "var(--fg-90)",
                      fontSize: "1.0625rem",
                      ...titleFade,
                    }}
                    // The page's own h1 names it; this copy is visual only
                    aria-hidden={hasPageTitle || undefined}
                    data-testid="library-title"
                    data-title-shown={titleShown}
                  >
                    {pageTitle}
                  </TitleTag>
                </div>
              </div>
              <div className="flex items-center justify-end gap-1.5 sm:gap-2 flex-shrink-0">
                {/* On the Library the filter panel already holds search */}
                {isLibraryRoute ? (
                  <HeaderIconButton
                    label={
                      headerDetailsOpen
                        ? "Hide search and filters"
                        : "Show search and filters"
                    }
                    active={headerDetailsOpen}
                    expanded={headerDetailsOpen}
                    controls="library-header-details"
                    testId="button-header-details-toggle"
                    onClick={toggleHeaderDetails}
                  >
                    <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  </HeaderIconButton>
                ) : (
                  searchButton("button-header-search")
                )}
                {quickButton}
                {themeButton("button-theme-toggle", "header-desktop-only")}
                {settingsButton("open-settings")}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Outside the bar, so focus in the sheet doesn't count as header focus */}
      {settingsOpen && (
        <Suspense fallback={null}>
          <SettingsSheet open onClose={closeSettings} />
        </Suspense>
      )}

      {/* Search modal rendered as portal; lazy chunk loads on first open */}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            query={searchQuery}
            setQuery={setSearchQuery}
            onClose={closeSearch}
          />
        </Suspense>
      )}
    </>
  );
}
