// The header slides away while reading, and any bar stuck under it moves with
// it. Both are slid with `transform` alone. Animating a stuck bar's `top`
// instead makes the browser lay the page out again on every frame, which
// stutters on a phone while the page itself is scrolling.

const SLIDE: KeyframeAnimationOptions = {
  duration: 260,
  easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
};

const running = new WeakMap<HTMLElement, Animation>();

/** How far the element's own transform already moves it down, in pixels. */
function ownOffset(el: HTMLElement): number {
  const { transform } = getComputedStyle(el);
  return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
}

/**
 * Apply a new header height and slide the header, and the bars under it, from
 * where they are drawn now to where that height puts them. A bar that is not
 * stuck does not move, so it is not animated.
 */
export function setHeaderHeight(height: string) {
  const root = document.documentElement;
  const previous = root.style.getPropertyValue("--app-header-height");
  if (previous === height) return;

  const bars = Array.from(
    document.querySelectorAll<HTMLElement>(".app-header, .sticky-under-header"),
  );
  // Nothing to slide from on first load
  const still =
    !previous ||
    typeof Element.prototype.animate !== "function" ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  // Read before cancelling, so turning back mid-slide carries on from there
  const before = still ? [] : bars.map((el) => el.getBoundingClientRect().top);

  bars.forEach((el) => {
    running.get(el)?.cancel();
    running.delete(el);
  });
  root.style.setProperty("--app-header-height", height);
  if (still) return;

  const moves = bars.map((el, i) => ({
    el,
    by: before[i] - el.getBoundingClientRect().top,
    rest: ownOffset(el),
  }));
  moves.forEach(({ el, by, rest }) => {
    if (Math.abs(by) < 1) return;
    running.set(
      el,
      el.animate(
        [
          { transform: `translateY(${rest + by}px)` },
          { transform: `translateY(${rest}px)` },
        ],
        SLIDE,
      ),
    );
  });
}
