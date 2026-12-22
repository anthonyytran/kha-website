import type { RefObject } from "react";
import { gsap, MOTION_OK, useGSAP } from "./motion";

/**
 * Lets the layers of a scene shift a little as the mouse moves over it.
 * Sets --x and --y on the scene, from -1 to 1. Each layer decides in CSS how far it goes.
 * Put the CSS translate on a wrapper, because GSAP takes over transforms on what it animates.
 */
export const usePointerDepth = (scene: RefObject<HTMLElement>) => {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
        const element = scene.current;
        if (!element) return;

        const at = { x: 0, y: 0 };
        const follow = ({ clientX, clientY }: PointerEvent) => {
          const { left, top, width, height } = element.getBoundingClientRect();
          gsap.to(at, {
            x: ((clientX - left) / width) * 2 - 1,
            y: ((clientY - top) / height) * 2 - 1,
            duration: 1.1,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => {
              element.style.setProperty("--x", at.x.toFixed(3));
              element.style.setProperty("--y", at.y.toFixed(3));
            },
          });
        };

        element.addEventListener("pointermove", follow);
        return () => {
          element.removeEventListener("pointermove", follow);
          element.style.removeProperty("--x");
          element.style.removeProperty("--y");
        };
      });
    },
    { scope: scene }
  );
};
