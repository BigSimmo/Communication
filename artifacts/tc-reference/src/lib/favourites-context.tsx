import { createContext, useContext, useEffect, useRef, useState } from "react";
import type {
  FavouritesState,
  FavouritePhrase,
  RephrasedMap,
} from "./favourites-state";
import { useStorageSync } from "./storage-sync";
import {
  FAVOURITES_STORAGE_KEY,
  loadFavouritesState,
  migrateFavouritesState,
  saveFavouritesState,
  toggleFavouriteCard,
  toggleFavouritePhrase,
} from "./favourites-state";

interface FavouritesCtx {
  state: FavouritesState;
  toggleCard: (cardId: string) => void;
  togglePhrase: (phrase: FavouritePhrase) => void;
  isCardFav: (cardId: string) => boolean;
  isPhrasesFav: (cardId: string, text: string) => boolean;
  totalCount: number;
}

const FavCtx = createContext<FavouritesCtx | null>(null);

export function FavouritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<FavouritesState>(loadFavouritesState);
  const rephrasedRef = useRef<RephrasedMap | null>(null);
  const hasPhrases = state.phrases.length > 0;

  // Saved phrases whose card line was reworded follow the new wording. The
  // reworded-line map is large, so it loads after first paint and only once
  // someone has saved phrases. It migrates whatever is in memory when it
  // arrives, so a toggle made while it loads is kept even if storage fails.
  useEffect(() => {
    if (!hasPhrases || rephrasedRef.current) return;
    let cancelled = false;
    import("./rephrased-phrases")
      .then(({ REPHRASED }) => {
        rephrasedRef.current = REPHRASED;
        if (cancelled) return;
        setState((current) => {
          const next = migrateFavouritesState(current, REPHRASED);
          if (next !== current) saveFavouritesState(next);
          return next;
        });
      })
      // Offline before the chunk was cached: keep the saved texts as they are.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hasPhrases]);

  // Another tab changed favourites: reload so our next toggle builds on it.
  useStorageSync([FAVOURITES_STORAGE_KEY], () =>
    setState(loadFavouritesState(rephrasedRef.current ?? undefined)),
  );

  const toggleCard = (cardId: string) =>
    setState((s) => toggleFavouriteCard(s, cardId));

  const togglePhrase = (phrase: FavouritePhrase) =>
    setState((s) => toggleFavouritePhrase(s, phrase));

  const isCardFav = (cardId: string) => state.cardIds.includes(cardId);

  const isPhrasesFav = (cardId: string, text: string) =>
    state.phrases.some((p) => p.cardId === cardId && p.text === text);

  const totalCount = state.cardIds.length + state.phrases.length;

  return (
    <FavCtx.Provider
      value={{
        state,
        toggleCard,
        togglePhrase,
        isCardFav,
        isPhrasesFav,
        totalCount,
      }}
    >
      {children}
    </FavCtx.Provider>
  );
}

export function useFavourites(): FavouritesCtx {
  const ctx = useContext(FavCtx);
  if (!ctx)
    throw new Error("useFavourites must be used within FavouritesProvider");
  return ctx;
}
