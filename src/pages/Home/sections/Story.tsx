import { useRef } from "react";
import "./Story.css";
import belt from "../../../assets/photos/belt.webp";
import sparring from "../../../assets/photos/sparring.webp";
import victory from "../../../assets/photos/victory.webp";
import weighIn from "../../../assets/photos/weigh-in.webp";
import RecordLink from "../../../components/RecordLink/RecordLink";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/motion";

// Every photo fades to pure black at its edges, so it lifts out of the stage
const chapters = [
  {
    id: "unbeaten",
    date: "2022 to 2024",
    title: ["Seven fights,", "seven wins"],
    text: "Kha turned professional in March 2022. Nobody beat him in his first seven bouts.",
    photo: { src: victory, width: 1080, height: 1346 },
    alt: "Kha shouts in celebration with both fists raised and his gloves around his neck",
  },
  {
    id: "world-title",
    date: "December 2024",
    title: ["The eighth was for", "a world title"],
    text: "He flew to the Philippines to box Katsunari Takayama for the IBO minimumweight belt. It went all twelve rounds, and it was his first loss.",
    photo: { src: weighIn, width: 640, height: 420 },
    alt: "Kha and Katsunari Takayama face the camera with their fists up at the weigh-in",
  },
  {
    id: "champion",
    date: "April 2025",
    title: ["Four months later,", "champion"],
    text: "He beat Daniel Anderson over ten rounds to win the Australian light flyweight title.",
    photo: { src: belt, width: 620, height: 674 },
    alt: "Kha smiles in the ring with the green championship belt on his shoulder, beside a man holding a trophy",
  },
  {
    id: "again",
    date: "December 2025",
    title: ["He lost it,", "then won another"],
    text: "Simon Za Thang took the belt that August. By December Kha had dropped a division and won the Australian minimumweight title.",
    photo: { src: sparring, width: 655, height: 830 },
    alt: "Kha looks over a tight guard while sparring",
  },
];

const HOLD = 1; // how long a chapter stays lit
const CHANGE = 0.35; // how long the lights take to go down or up

/** Four chapters on one stage. The lights drop between them as you scroll. */
const Story = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: CHANGE },
          scrollTrigger: {
            trigger: scene.current,
            start: "top 5%",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
        const parts = gsap.utils.selector(scene);
        const bars = parts(".story__bar");

        parts(".chapter").forEach((chapter, index, all) => {
          const part = gsap.utils.selector(chapter);
          const start = index * (HOLD + CHANGE * 2);
          const lightsDown = start + CHANGE + HOLD;

          timeline
            .fromTo(
              part(".chapter__photo, .chapter__shade"),
              { opacity: 0 },
              { opacity: 1 },
              start
            )
            .fromTo(
              part(".chapter__photo img"),
              { scale: 1.12 },
              { scale: 1, duration: HOLD + CHANGE * 2 },
              start
            )
            .fromTo(
              part(".chapter__line > span"),
              { yPercent: 120 },
              { yPercent: 0, stagger: 0.12, ease: "power2.out" },
              start + 0.08
            )
            .fromTo(part(".chapter__note"), { opacity: 0 }, { opacity: 1 }, start + 0.3)
            .fromTo(
              bars[index],
              { scaleX: 0 },
              { scaleX: 1, duration: HOLD + CHANGE * 2 },
              start
            );

          if (index === all.length - 1) {
            // Hidden as well as clear, so it can't be clicked before it shows
            timeline.fromTo(
              part(".chapter__link"),
              { autoAlpha: 0 },
              { autoAlpha: 1 },
              start + 0.3
            );
            return;
          }
          timeline
            .to(
              part(".chapter__photo, .chapter__shade, .chapter__note"),
              { opacity: 0 },
              lightsDown
            )
            .to(
              part(".chapter__line > span"),
              { yPercent: -120, stagger: 0.06, ease: "power2.in" },
              lightsDown
            );
        });
      });
    },
    { scope: scene }
  );

  return (
    <section className="story" ref={scene} data-theme="dark" aria-label="His career so far">
      <div className="story__stage">
        {chapters.map(({ id, date, title, text, photo, alt }, index) => (
          <article key={id} className={`chapter chapter--${id}`}>
            <div className="chapter__photo">
              <img {...photo} alt={alt} loading="lazy" />
            </div>
            <div className="chapter__text">
              <h2 className="chapter__title display">
                <span className="chapter__shade" />
                {title.map((line) => (
                  <span key={line} className="chapter__line">
                    <span>{line} </span>
                  </span>
                ))}
              </h2>
              <div className="chapter__note">
                <p className="chapter__date">{date}</p>
                <p>{text}</p>
                {index === chapters.length - 1 && (
                  <div className="chapter__link">
                    <RecordLink />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
        <ol className="story__progress" aria-hidden="true">
          {chapters.map(({ id }) => (
            <li key={id}>
              <span className="story__bar" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Story;
