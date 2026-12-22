import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./Record.css";
import ring from "../../assets/photos/ring.webp";
import BoutRow from "./BoutRow";
import { linkProps } from "../../data/channels";
import { BOXREC_URL, career, fights, groupByYear } from "../../data/fights";

const score = [
  ["Wins", career.wins],
  ["Losses", career.losses],
  ["Draws", career.draws],
];

const Record = () => {
  const [titlesOnly, setTitlesOnly] = useState(false);
  const years = groupByYear(titlesOnly ? fights.filter(({ title }) => title) : fights);

  return (
    <div data-theme="dark">
      <section className="record-head">
        <img
          src={ring}
          width={580}
          height={540}
          alt="The referee raises Kha's hand in the centre of the ring as his opponent looks down"
        />
        <h1 className="display">Professional record</h1>
        <dl className="record-head__score display">
          {score.map(([label, count]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <ul className="record-head__totals">
          <li>{career.bouts} fights</li>
          <li>{career.titleFights} title bouts</li>
          <li>{career.australianTitles} Australian titles</li>
        </ul>
      </section>

      <section className="fights" aria-label="Every fight">
        <div className="fights__bar">
          <div className="fights__filters" role="group" aria-label="Show">
            <button
              type="button"
              aria-pressed={!titlesOnly}
              onClick={() => setTitlesOnly(false)}
            >
              All fights ({career.bouts})
            </button>
            <button
              type="button"
              aria-pressed={titlesOnly}
              onClick={() => setTitlesOnly(true)}
            >
              Title bouts ({career.titleFights})
            </button>
          </div>
          <a {...linkProps(BOXREC_URL)}>
            BoxRec
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        {years.map(([year, bouts]) => (
          <section key={year} className="fights__year">
            <h2 className="display">{year}</h2>
            <ol>
              {bouts.map((fight) => (
                <BoutRow key={fight.id} fight={fight} />
              ))}
            </ol>
          </section>
        ))}
      </section>
    </div>
  );
};

export default Record;
