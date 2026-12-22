import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Font files can arrive after the scenes are measured. The build has no document.
if (typeof document !== "undefined") {
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/** Every scroll scene sits behind this query, so without it pages are plain and static. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Phones held upright. The same query sets their layout in Hero.css and NewCorner.css. */
export const PHONE = "(max-aspect-ratio: 1/1) and (max-width: 599px)";

export { gsap, ScrollTrigger, useGSAP };
