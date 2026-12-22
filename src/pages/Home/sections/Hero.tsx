import { useRef } from "react";
import "./Hero.css";
import SponsorButton from "../../../components/SponsorButton/SponsorButton";
import khaFront from "../../../assets/photos/kha-front.webp";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/motion";

/** Opens fully lit. Scrolling pushes in on Kha, then cuts the lights. */
const Hero = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const stage = gsap.utils.selector(scene)(".hero__stage")[0];
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scene.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              onUpdate: ({ progress }) => {
                stage.dataset.theme = progress > 0.88 ? "dark" : "light";
              },
            },
          })
          .to(".hero__word--first", { xPercent: -14, duration: 1 }, 0)
          .to(".hero__word--last", { xPercent: 14, duration: 1 }, 0)
          .to(".hero__figure", { scale: 1.14, duration: 1 }, 0)
          .to(".hero__foot", { autoAlpha: 0, duration: 0.1 }, 0.74)
          .to(".hero__shade", { opacity: 1, duration: 0.06 }, 0.85);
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
