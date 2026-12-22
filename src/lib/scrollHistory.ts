const STORE = "scroll-history";

/** How far down each history entry was left. */
let positions: Record<string, number> = {};
let current = "";

/** Starts recording an entry, and returns where it was left if it has been open before. */
export const openEntry = (entry: string): number | undefined => {
  current = entry;
  return positions[entry];
};

/** Notes where the open entry is now. */
export const recordPosition = () => {
  positions[current] = window.scrollY;
};

/** Keeps the positions up to date, and saves them when the visitor leaves the site. */
export const trackScroll = () => {
  const save = () => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(positions));
    } catch {
      // Storage is blocked or full. Going back within the site still works.
    }
  };

  window.addEventListener("scroll", recordPosition, { passive: true });
  window.addEventListener("pagehide", save);
  return () => {
    window.removeEventListener("scroll", recordPosition);
    window.removeEventListener("pagehide", save);
  };
};

/** Reads back what was saved. True if the browser's back or forward button loaded this page. */
export const loadedFromHistory = () => {
  try {
    positions = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
  } catch {
    positions = {};
  }
  const [load] = performance.getEntriesByType(
    "navigation"
  ) as PerformanceNavigationTiming[];
  return load?.type === "back_forward";
};
