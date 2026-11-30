import {
  isRecord,
  safeParseJSON,
  sanitiseStringArray,
} from "./storage-validation";

export interface FavouritePhrase {
  cardId: string;
  cardTitle: string;
  groupLabel: string;
  text: string;
}

export interface FavouritesState {
  cardIds: string[];
  phrases: FavouritePhrase[];
}

export const FAVOURITES_STORAGE_KEY = "tc_favourites";
const STORAGE_KEY = FAVOURITES_STORAGE_KEY;
const DEFAULT: FavouritesState = { cardIds: [], phrases: [] };

// Favourite phrases are keyed by (cardId, text). Card content was normalised
// at one point (full-wrap quotes stripped, Unicode ellipsis -> "..."), and
// saveable lines get reworded, so stored favourites saved before a change
// would no longer match. This idempotent migration applies the generic
// transforms on every load, plus the reworded-line map when the caller passes
// it. The map lives in ./rephrased-phrases and is loaded lazily by
// ./favourites-context so it stays off the first-paint bundle.
export type RephrasedMap = Readonly<
  Record<string, Readonly<Record<string, string>>>
>;

const NO_REPHRASES: RephrasedMap = {};

function normalisePhraseText(
  cardId: string,
  text: string,
  rephrased: RephrasedMap,
): string {
  let t = text.replaceAll("…", "...");
  // Strip a single full wrap of double or single quotes
  if (t.length > 1 && t.startsWith('"') && t.endsWith('"')) t = t.slice(1, -1);
  if (t.length > 1 && t.startsWith("'") && t.endsWith("'")) t = t.slice(1, -1);
  return rephrased[cardId]?.[t] ?? t;
}

function isFavouritePhrase(value: unknown): value is FavouritePhrase {
  return (
    isRecord(value) &&
    typeof value.cardId === "string" &&
    typeof value.text === "string" &&
    typeof value.cardTitle === "string" &&
    typeof value.groupLabel === "string"
  );
}

/**
 * Shape check for stored favourites: keeps the string card ids and the
 * well-formed phrases, drops everything else. Valid phrase objects are kept
 * as-is (same reference), so the normalisation migration below still sees
 * exactly what was stored.
 */
export function sanitiseFavouritesState(value: unknown): FavouritesState {
  if (!isRecord(value)) return DEFAULT;
  return {
    cardIds: sanitiseStringArray(value.cardIds),
    phrases: Array.isArray(value.phrases)
      ? value.phrases.filter(isFavouritePhrase)
      : [],
  };
}

export function loadFavouritesState(
  rephrased: RephrasedMap = NO_REPHRASES,
): FavouritesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT;
    const state = sanitiseFavouritesState(safeParseJSON(raw));
    let changed = false;
    const phrases = state.phrases.map((p) => {
      const text = normalisePhraseText(p.cardId, p.text, rephrased);
      if (text === p.text) return p;
      changed = true;
      return { ...p, text };
    });
    if (changed) {
      const next = { ...state, phrases };
      saveFavouritesState(next);
      return next;
    }
    return state;
  } catch {
    return DEFAULT;
  }
}

export function saveFavouritesState(state: FavouritesState): void {
  // Private browsing / quota-exceeded must not break the toggle handlers —
  // the in-memory state still updates, persistence just silently degrades.
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function toggleFavouriteCard(
  state: FavouritesState,
  cardId: string,
): FavouritesState {
  const has = state.cardIds.includes(cardId);
  const next: FavouritesState = has
    ? { ...state, cardIds: state.cardIds.filter((id) => id !== cardId) }
    : { ...state, cardIds: [...state.cardIds, cardId] };
  saveFavouritesState(next);
  return next;
}

export function toggleFavouritePhrase(
  state: FavouritesState,
  phrase: FavouritePhrase,
): FavouritesState {
  const has = state.phrases.some(
    (p) => p.text === phrase.text && p.cardId === phrase.cardId,
  );
  const next: FavouritesState = has
    ? {
        ...state,
        phrases: state.phrases.filter(
          (p) => !(p.text === phrase.text && p.cardId === phrase.cardId),
        ),
      }
    : { ...state, phrases: [...state.phrases, phrase] };
  saveFavouritesState(next);
  return next;
}
