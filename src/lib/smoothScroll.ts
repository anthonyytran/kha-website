import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, MOTION_OK, ScrollTrigger } from "./motion";

let lenis: Lenis | undefined;

/** Eases wheel scrolling so the scroll scenes move evenly. Touch keeps its native feel. */
export const startSmoothScroll = () => {
  const media = gsap.matchMedia();

  media.add(MOTION_OK, () => {
    const instance = new Lenis({ lerp: 0.12, anchors: true });
    const tick = (time: number) => instance.raf(time * 1000);

    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = undefined;
    };
  });

  return () => media.revert();
};

/** Jumps without easing, even while a smooth scroll is still running. */
export const jumpTo = (target: number | HTMLElement) => {
  if (lenis) {
    lenis.resize(); // the page may have just changed height
    lenis.scrollTo(target, { immediate: true, force: true });
  } else if (typeof target === "number") window.scrollTo(0, target);
  else target.scrollIntoView();
};

/** Eases up to the start of the page, and moves the keyboard there too. */
export const scrollToTop = () => {
  document.getElementById("main")?.focus({ preventScroll: true });
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo(0, 0);
};
