import { useRef } from "react";
import "./NewCorner.css";
import haze from "../../../assets/photos/haze.webp";
import khaBackLit from "../../../assets/photos/kha-back-lit.webp";
import { gsap, MOTION_OK, PHONE, useGSAP } from "../../../lib/motion";

/** The last chapter: a blue light comes on behind Kha and shows his new gym's name. */
const NewCorner = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ motion: MOTION_OK, phone: PHONE }, ({ conditions }) => {
        if (!conditions?.motion) return;
        // On phones he stands below the name. It comes first, and is lit by the
        // time it is fully on screen, so nobody can stop with it still dark.
        const { start, figureAt, hazeAt, title } = conditions.phone
          ? {
              start: "top 95%",
              figureAt: 0.25,
              hazeAt: 0.3,
              title: { at: 0, duration: 0.2, stagger: 0.04 },
            }
          : {
              start: "top 75%",
              figureAt: 0,
              hazeAt: 0.2,
              title: { at: 0.3, duration: 0.4, stagger: 0.08 },
            };

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scene.current,
              start,
              end: "bottom bottom",
              scrub: 0.4,
            },
          })
          .from(".corner__figure", { opacity: 0, yPercent: 8, duration: 0.45 }, figureAt)
          .from(".corner__haze", { opacity: 0, scale: 0.7, duration: 0.6 }, hazeAt)
          .from(
            ".corner__title > span",
            {
              opacity: 0,
              xPercent: -14,
              duration: title.duration,
              stagger: title.stagger,
              ease: "power2.out",
            },
            title.at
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
          <span className="corner__intro">
            <span>Now </span>fighting out of
          </span>{" "}
          <span>Northern</span> <span>Boxing</span> <span>Academy</span>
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
