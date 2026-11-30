import { createContext, useContext, useEffect, useState } from "react";
import type { FavouritesState, FavouritePhrase } from "./favourites-state";
import { useStorageSync } from "./storage-sync";
import {
  FAVOURITES_STORAGE_KEY,
  loadFavouritesState,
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

  // Saved phrases whose card line was reworded follow the new wording. The
  // reworded-line map is large, so it loads after first paint and only for
  // someone who has saved phrases.
  useEffect(() => {
    if (loadFavouritesState().phrases.length === 0) return;
    let cancelled = false;
    import("./rephrased-phrases")
      .then(({ REPHRASED }) => {
        if (cancelled) return;
        const migrated = loadFavouritesState(REPHRASED);
        setState((current) =>
          JSON.stringify(current) === JSON.stringify(migrated)
            ? current
            : migrated,
        );
      })
      // Offline before the chunk was cached: keep the saved texts as they are.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Another tab changed favourites: reload so our next toggle builds on it.
  useStorageSync([FAVOURITES_STORAGE_KEY], () =>
    setState(loadFavouritesState()),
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
