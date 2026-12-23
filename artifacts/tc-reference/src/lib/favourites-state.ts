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
// would no longer match. Defer those transforms until the lazy reworded-line
// map is available so startup never strips punctuation from an already
// migrated key before it can recognise the card's current text.
export type RephrasedMap = Readonly<
  Record<string, Readonly<Record<string, string>>>
>;

function normaliseLegacyPhraseText(text: string): string {
  let t = text.replaceAll("…", "...");
  // Strip a single full wrap of double or single quotes.
  if (t.length > 1 && t.startsWith('"') && t.endsWith('"')) t = t.slice(1, -1);
  if (t.length > 1 && t.startsWith("'") && t.endsWith("'")) t = t.slice(1, -1);
  return t;
}

function normalisePhraseText(
  cardId: string,
  text: string,
  rephrased: RephrasedMap,
): string {
  const legacy = normaliseLegacyPhraseText(text);
  // Card ids and texts come from storage, so only own keys count (never
  // inherited ones such as "constructor").
  const forCard = Object.hasOwn(rephrased, cardId)
    ? rephrased[cardId]
    : undefined;
  if (!forCard) return legacy;

  const targets = Object.values(forCard);
  if (targets.includes(text)) return text;
  if (Object.hasOwn(forCard, legacy)) return forCard[legacy];

  // Recover a target already normalised by an older load, but only if the
  // stripped form identifies exactly one current wording on this card.
  let match: string | undefined;
  for (const target of targets) {
    if (normaliseLegacyPhraseText(target) !== legacy) continue;
    if (match !== undefined && match !== target) return legacy;
    match = target;
  }
  return match ?? legacy;
}

/**
 * Normalise every saved phrase and drop repeats of the same (cardId, text):
 * two old wordings can map to one new line, and a line saved while the map
 * was loading can already hold the new wording. Keeps the first copy, and
 * returns the same state object when nothing changes. Without the map,
 * preserve exact text and remove only exact duplicates.
 */
export function migrateFavouritesState(
  state: FavouritesState,
  rephrased?: RephrasedMap,
): FavouritesState {
  let changed = false;
  const seen = new Set<string>();
  const phrases: FavouritePhrase[] = [];
  for (const p of state.phrases) {
    const text = rephrased
      ? normalisePhraseText(p.cardId, p.text, rephrased)
      : p.text;
    const key = `${p.cardId}\u0000${text}`;
    if (seen.has(key)) {
      changed = true;
      continue;
    }
    seen.add(key);
    if (text === p.text) {
      phrases.push(p);
    } else {
      changed = true;
      phrases.push({ ...p, text });
    }
  }
  return changed ? { ...state, phrases } : state;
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

export function loadFavouritesState(rephrased?: RephrasedMap): FavouritesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT;
    const state = sanitiseFavouritesState(safeParseJSON(raw));
    const next = migrateFavouritesState(state, rephrased);
    if (next !== state) saveFavouritesState(next);
    return next;
  } catch {
    return DEFAULT;
  }
}

export function saveFavouritesState(state: FavouritesState): void {
  // Private browsing / quota-exceeded must not break the toggle handlers —
  // the in-memory state still updates, and the person is told it wasn't kept.
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setSaveFailed(false);
  } catch {
    setSaveFailed(true);
  }
}

let saveFailed = false;
const saveListeners = new Set<() => void>();

function setSaveFailed(failed: boolean) {
  if (failed === saveFailed) return;
  saveFailed = failed;
  // Saves can run inside a React state updater, so tell listeners afterwards.
  queueMicrotask(() => saveListeners.forEach((listener) => listener()));
}

/** True after a refused save, until a save succeeds or the warning is dismissed. */
export const favouritesSaveFailed = () => saveFailed;

export const dismissFavouritesSaveWarning = () => setSaveFailed(false);

export function subscribeFavouritesSave(listener: () => void): () => void {
  saveListeners.add(listener);
  return () => {
    saveListeners.delete(listener);
  };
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
