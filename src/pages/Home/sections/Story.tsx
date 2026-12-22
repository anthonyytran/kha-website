import { useRef } from "react";
import "./Story.css";
import belt from "../../../assets/photos/belt.webp";
import sparring from "../../../assets/photos/sparring.webp";
import victory from "../../../assets/photos/victory.webp";
import weighIn from "../../../assets/photos/weigh-in.webp";
import RecordLink from "../../../components/RecordLink/RecordLink";
import { gsap, MOTION_OK, type ScrollTrigger, useGSAP } from "../../../lib/motion";
import { LIGHTS_OUT } from "./Hero";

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
    title: ["Down a division,", "champion again"],
    text: "Simon Za Thang took the belt that August. By December Kha had dropped a division and won the Australian minimumweight title.",
    photo: { src: sparring, width: 655, height: 830 },
    alt: "Kha looks over a tight guard while sparring",
  },
];

const DARK = 120; // yPercent that puts a line of the title outside its mask

/** Four chapters on one stage. The lights drop between them as you scroll. */
const Story = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const parts = gsap.utils.selector(scene);
        const link = parts(".chapter__link"); // only the last chapter has one
        const stages = parts(".chapter").map((chapter) => {
          const part = gsap.utils.selector(chapter);
          return {
            image: part(".chapter__photo img"),
            lights: part(".chapter__photo, .chapter__shade, .chapter__note"),
            lines: part(".chapter__line > span"),
          };
        });

        let lit = -1; // -1 is before the first chapter, while the hero is lit
        let change: gsap.core.Timeline | undefined;

        // Scrolling picks the chapter, then the change plays by itself. Tied to the
        // scroll position, it could be left half done with nothing to read.
        const light = (next: number) => {
          if (next === lit) return;
          const way = next > lit ? 1 : -1;
          lit = next;
          change?.kill();
          change = gsap.timeline();

          for (const [index, { lights, lines }] of stages.entries()) {
            const at = Number(gsap.getProperty(lines[0], "yPercent"));
            if (index === next) {
              if (Math.abs(at) === DARK) gsap.set(lines, { yPercent: DARK * way });
              change
                .to(lights, { opacity: 1, duration: 0.4, stagger: 0.08 }, 0.2)
                .to(
                  lines,
                  { yPercent: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
                  0.2
                );
            } else {
              // Leaves the way it was already going
              const out = at === 0 ? -DARK * way : DARK * Math.sign(at);
              change
                .to(lights, { opacity: 0, duration: 0.25 }, 0)
                .to(lines, { yPercent: out, duration: 0.25, ease: "power2.in" }, 0);
            }
          }
          // Hidden as well as clear, so it can't be clicked before it shows
          const last = next === stages.length - 1;
          change.to(link, { autoAlpha: last ? 1 : 0, duration: 0.25 }, last ? 0.4 : 0);
        };

        for (const { lights, lines } of stages) {
          gsap.set(lights, { opacity: 0 });
          gsap.set(lines, { yPercent: DARK });
        }
        gsap.set(link, { autoAlpha: 0 });

        const follow = ({ progress }: ScrollTrigger) =>
          light(
            progress > 0
              ? Math.min(Math.floor(progress * stages.length), stages.length - 1)
              : -1
          );
        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: scene.current,
            start: LIGHTS_OUT,
            end: "bottom bottom",
            scrub: 0.5,
            onUpdate: follow,
            onRefresh: follow,
          },
        });
        const bars = parts(".story__bar");
        stages.forEach(({ image }, index) => {
          timeline
            .fromTo(image, { scale: 1.12 }, { scale: 1 }, index)
            .fromTo(bars[index], { scaleX: 0 }, { scaleX: 1 }, index);
        });

        return () => change?.kill();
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
