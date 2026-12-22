import { useRef } from "react";
import "./Backers.css";
import SponsorButton from "../../../components/SponsorButton/SponsorButton";
import SponsorLogo from "../../../components/SponsorLogo/SponsorLogo";
import { career } from "../../../data/fights";
import { sponsors } from "../../../data/sponsors";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/motion";

// Three rows, as even as possible
const cut = (row: number) => Math.round((row * sponsors.length) / 3);
const rows = [0, 1, 2].map((row) => sponsors.slice(cut(row), cut(row + 1)));

/** The house lights come up. Rows of logos slide past each other with the scroll. */
const Backers = () => {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".backers__row").forEach((row, index) => {
          const overflow = () => Math.min(0, window.innerWidth - row.scrollWidth);
          const [from, to] = index % 2 ? [overflow, () => 0] : [() => 0, overflow];
          gsap.fromTo(
            row,
            { x: from },
            {
              x: to,
              ease: "none",
              scrollTrigger: {
                trigger: ".backers__rows",
                start: "top 95%",
                end: "bottom 5%",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    },
    { scope: scene }
  );

  return (
    <section className="backers" ref={scene} data-theme="light">
      <h2 className="display">Backed by {sponsors.length}&nbsp;businesses</h2>
      <div className="backers__rows">
        {rows.map((row, index) => (
          <ul key={index} className="backers__row">
            {row.map((sponsor) => (
              <li key={sponsor.name}>
                <SponsorLogo sponsor={sponsor} />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="backers__text">
        <p>
          Kha has fought {career.inMelbourne} of his {career.bouts} professional
          bouts at home in Melbourne.
        </p>
        <SponsorButton />
      </div>
    </section>
  );
};

export default Backers;
