import { FavouritesSaveWarning } from "@/components/favourites-save-warning";
import { UpdateToast } from "@/components/update-toast";

// One fixed column for the bottom messages, so one never covers another.
export function ToastStack() {
  return (
    <div
      data-testid="toast-stack"
      className="toast-stack pointer-events-none fixed z-50 flex flex-col gap-2"
    >
      <UpdateToast />
      <FavouritesSaveWarning />
    </div>
  );
}
