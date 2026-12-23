import { useSyncExternalStore } from "react";
import { TriangleAlert, X } from "lucide-react";
import {
  dismissFavouritesSaveWarning,
  favouritesSaveFailed,
  subscribeFavouritesSave,
} from "@/lib/favourites-state";

// Shown while the browser refuses to store favourites (storage full or blocked),
// so they are not lost without a word. A later successful save clears it, and
// after it is dismissed the next refused save shows it again.
export function FavouritesSaveWarning() {
  const failed = useSyncExternalStore(
    subscribeFavouritesSave,
    favouritesSaveFailed,
  );
  if (!failed) return null;

  return (
    <div
      role="alert"
      data-testid="favourites-save-warning"
      className="pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3"
      style={{
        background: "var(--surface-dd)",
        border: "1px solid var(--fg-15)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      <TriangleAlert
        aria-hidden="true"
        className="w-4 h-4 flex-shrink-0"
        style={{ color: "var(--brand)" }}
      />
      <p className="flex-1 text-sm">
        Your favourites couldn&apos;t be saved on this device. This change may
        be lost when you close the app.
      </p>
      <button
        type="button"
        onClick={dismissFavouritesSaveWarning}
        aria-label="Dismiss"
        className="-mr-2 w-11 h-11 flex items-center justify-center rounded-lg flex-shrink-0"
        style={{ color: "var(--fg-55)" }}
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
