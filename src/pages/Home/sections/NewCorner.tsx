import { useRef } from "react";
import "./NewCorner.css";
import haze from "../../../assets/photos/haze.webp";
import khaBackLit from "../../../assets/photos/kha-back-lit.webp";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/motion";

/** The last chapter: a blue light comes on behind Kha and shows his new gym's name. */
const NewCorner = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scene.current,
              start: "top 75%",
              end: "bottom bottom",
              scrub: 0.4,
            },
          })
          .from(".corner__figure", { opacity: 0, yPercent: 8, duration: 0.45 }, 0)
          .from(".corner__haze", { opacity: 0, scale: 0.7, duration: 0.6 }, 0.2)
          .from(
            ".corner__title > span",
            {
              opacity: 0,
              xPercent: -14,
              duration: 0.4,
              stagger: 0.08,
              ease: "power2.out",
            },
            0.3
          );
      });
    },
    { scope: scene }
  );

  return (
    <section className="corner" ref={scene} data-theme="dark">
      <div className="corner__stage">
        <img
          className="corner__haze"
          src={haze}
          width={1400}
          height={1100}
          alt=""
          loading="lazy"
        />
        <h2 className="corner__title display">
          <span className="corner__intro">Now fighting out of </span>
          <span>Northern </span>
          <span>Boxing </span>
          <span>Academy</span>
        </h2>
        <img
          className="corner__figure"
          src={khaBackLit}
          width={1000}
          height={1005}
          alt="Kha from behind in blue light, gloves out wide, with a large tattoo across his shoulders"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default NewCorner;
