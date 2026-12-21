import { useRef } from "react";
import "./Record.css";
import ring from "../../assets/photos/ring.webp";
import BoutRow from "./BoutRow";
import { career, fights, groupByYear } from "../../data/fights";
import { gsap, MOTION_OK, useGSAP } from "../../lib/motion";

const years = groupByYear(fights);
const debut = fights[fights.length - 1];

const Record = () => {
  const scene = useRef<HTMLDivElement>(null);

  // Each name lights up as it scrolls into view
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".bout").forEach((bout) => {
          gsap.from(bout, {
            opacity: 0.15,
            ease: "none",
            scrollTrigger: {
              trigger: bout,
              start: "top 96%",
              end: "top 68%",
              scrub: 0.3,
            },
          });
        });
      });
    },
    { scope: scene }
  );

  return (
    <div ref={scene} data-theme="dark">
      <section className="record-head">
        <img
          src={ring}
          width={580}
          height={540}
          alt="The referee raises Kha's hand in the centre of the ring as his opponent looks down"
        />
        <h1 className="record-head__title display">
          <span className="record-head__wins">{career.wins} wins </span>
          <span className="record-head__from">
            from {career.bouts} professional fights
          </span>
        </h1>
        <p>
          Kha made his debut in {debut.month} {debut.year} and has fought for a
          title {career.titleFights} times. Results are from{" "}
          <a
            href="https://boxrec.com/en/box-pro/1048076"
            target="_blank"
            rel="noopener noreferrer"
          >
            BoxRec
          </a>
          .
        </p>
      </section>

      <div className="record-years">
        {years.map(([year, bouts]) => (
          <section key={year} className="record-year">
            <h2 className="record-year__label display">{year}</h2>
            <ol className="record-year__bouts">
              {bouts.map((fight) => (
                <BoutRow key={fight.id} fight={fight} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Record;
