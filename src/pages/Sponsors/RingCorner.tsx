import { useRef } from "react";
import "./RingCorner.css";
import arena from "../../assets/ring/arena.webp";
import corner from "../../assets/ring/corner.webp";
import khaFrontLit from "../../assets/photos/kha-front-lit.webp";
import { EmailIcon, InstagramIcon } from "../../components/Icons/Icons";
import { linkProps } from "../../data/channels";
import { instagram, sponsorEmailUrl } from "../../data/site";
import { gsap, MOTION_OK, useGSAP } from "../../lib/motion";
import { usePointerDepth } from "../../lib/pointerDepth";

/** Kha waits in his corner of the ring. The lights come up as you scroll to him. */
const RingCorner = () => {
  const scene = useRef<HTMLElement>(null);
  usePointerDepth(scene);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: scene.current,
              start: "top 80%",
              end: "center center",
              scrub: 0.4,
            },
          })
          .from(".ring-corner__arena img", { scale: 1.18, opacity: 0.25 }, 0)
          .from(".ring-corner__ring img", { scale: 1.08, opacity: 0.2 }, 0)
          .from(".ring-corner__kha img", { xPercent: 16, opacity: 0 }, 0)
          .from(
            ".ring-corner__line",
            { xPercent: -12, opacity: 0, duration: 0.6, stagger: 0.15 },
            0.1
          );
      });
    },
    { scope: scene }
  );

  return (
    <section
      id="sponsor-kha"
      className="ring-corner"
      ref={scene}
      data-theme="dark"
    >
      <div className="ring-corner__arena">
        <img src={arena} width={1600} height={1000} alt="" loading="lazy" />
      </div>
      <div className="ring-corner__ring">
        <img src={corner} width={2000} height={1250} alt="" loading="lazy" />
      </div>
      <div className="ring-corner__kha">
        <img
          src={khaFrontLit}
          width={833}
          height={1403}
          alt="Kha with his guard up beside a blue corner pad that carries his name"
          loading="lazy"
        />
      </div>
      <div className="ring-corner__text">
        <h2 className="display">
          <span className="ring-corner__line">Get in his </span>
          <span className="ring-corner__line">corner</span>
        </h2>
        <p>
          Want to back Kha for his next fight? Send him an email or a message on
          Instagram.
        </p>
        <div className="actions">
          <a {...linkProps(sponsorEmailUrl)} className="button">
            <EmailIcon />
            Email Kha
          </a>
          <a {...linkProps(instagram.url)} className="button button--quiet">
            <InstagramIcon />
            Message Kha
          </a>
        </div>
      </div>
    </section>
  );
};

export default RingCorner;
