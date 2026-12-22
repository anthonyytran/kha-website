import { useEffect, useState } from "react";
import { pages, type Theme } from "../../data/site";

const HEADER_MIDDLE = 40; // px from the top of the window

/** The ground under the header, set by the last data-theme element that crosses it. */
const themeUnderHeader = () => {
  let theme: Theme = "dark";
  for (const element of document.querySelectorAll<HTMLElement>("[data-theme]")) {
    const { top, bottom } = element.getBoundingClientRect();
    if (top <= HEADER_MIDDLE && bottom > HEADER_MIDDLE) {
      theme = element.dataset.theme as Theme;
    }
  }
  return theme;
};

/** Matches the header to the scene below it, and hides it while scrolling down. */
export const useHeaderState = (pathname: string) => {
  const [state, setState] = useState(() => ({
    theme: (pages.find(({ path }) => path === pathname) ?? pages[0]).opensOn,
    hidden: false,
    atTop: true,
  }));

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const change = Math.sign(y - lastY);
      const theme = themeUnderHeader();
      const atTop = y < 8;
      lastY = y;
      setState((previous) => {
        // Standing still keeps the header as it was
        const hidden = !atTop && (change === 0 ? previous.hidden : change > 0);
        return theme === previous.theme &&
          hidden === previous.hidden &&
          atTop === previous.atTop
          ? previous
          : { theme, hidden, atTop };
      });
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  return state;
};
