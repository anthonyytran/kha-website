import { useRef } from "react";
import "./Hero.css";
import SponsorButton from "../../../components/SponsorButton/SponsorButton";
import khaFront from "../../../assets/photos/kha-front.webp";
import { gsap, MOTION_OK, PHONE, ScrollTrigger, useGSAP } from "../../../lib/motion";

/** Where the hero goes dark and the story lights its first chapter: as its stage reaches the top. */
export const LIGHTS_OUT = "top 3%";

/** Opens fully lit. Scrolling pushes in on Kha, then cuts the lights. */
const Hero = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ motion: MOTION_OK, phone: PHONE }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const stage = gsap.utils.selector(scene)(".hero__stage")[0];

        // A switch and not a fade tied to scrolling, so nobody can stop in the dark
        const cutLights = ({ progress }: ScrollTrigger) => {
          const theme = progress > 0 ? "dark" : "light";
          if (theme === stage.dataset.theme) return;
          stage.dataset.theme = theme;
          gsap.to(".hero__shade", {
            opacity: theme === "dark" ? 1 : 0,
            duration: 0.2,
            overwrite: true,
          });
        };
        ScrollTrigger.create({
          trigger: scene.current?.nextElementSibling, // the story
          start: LIGHTS_OUT,
          end: "bottom bottom",
          onUpdate: cutLights,
          onRefresh: cutLights,
        });

        // On phones the letters already fill the width, so they part less
        const { apart, push } = conditions.phone
          ? { apart: 3, push: 1.06 }
          : { apart: 14, push: 1.14 };

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scene.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
            },
          })
          .to(".hero__word--first", { xPercent: -apart, duration: 1 }, 0)
          .to(".hero__word--last", { xPercent: apart, duration: 1 }, 0)
          .to(".hero__figure", { scale: push, duration: 1 }, 0)
          .to(".hero__foot", { autoAlpha: 0, duration: 0.1 }, 0.74);
      });
    },
    { scope: scene }
  );

  return (
    <section className="hero" ref={scene}>
      <div className="hero__stage" data-theme="light">
        <h1 className="hero__name display">
          <span className="hero__word hero__word--first">
            <span>Kha</span>
          </span>{" "}
          <span className="hero__word hero__word--last">
            <span>Lu</span>
          </span>
        </h1>
        <div className="hero__figure">
          <img
            src={khaFront}
            width={545}
            height={930}
            alt="Kha in blue trunks and black gloves, guard up, looking across the ring"
          />
        </div>
        <div className="hero__shade" />
        <div className="hero__foot">
          <p className="display display--small">
            Two-time <br />Australian champion
          </p>
          <SponsorButton />
        </div>
      </div>
    </section>
  );
};

export default Hero;
