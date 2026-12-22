import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Font files can arrive after the scenes are measured
document.fonts?.ready.then(() => ScrollTrigger.refresh());

/** Every scroll scene sits behind this query, so without it pages are plain and static. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
