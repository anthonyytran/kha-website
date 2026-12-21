import "./Record.css";
import corner from "../../assets/photos/corner.webp";
import ResultMark from "../../components/ResultMark/ResultMark";
import Waistband from "../../components/Waistband/Waistband";
import { career, fights, groupByYear, type Fight } from "../../data/fights";

const BoutRow = ({ fight }: { fight: Fight }) => {
  const details = [
    fight.rounds &&
      `${fight.rounds.ended} of ${fight.rounds.scheduled} rounds`,
    fight.weight,
  ].filter(Boolean);

  return (
    <li className="bout">
      <ResultMark result={fight.result} isTitleFight={Boolean(fight.title)} />
      <div>
        <h3>{fight.opponent}</h3>
        {fight.title && <p className="bout__title">{fight.title}</p>}
        <p className="bout__venue">
          {fight.month}, {fight.venue}
        </p>
      </div>
      <div className="bout__details">
        {details.length > 0 && <p>{details.join(", ")}</p>}
        <p>Record {fight.record}</p>
      </div>
    </li>
  );
};

const Record = () => (
  <>
    <Waistband>Record</Waistband>

    <section className="section">
      <div className="record">
        <div className="record__summary">
          <h2>{career.summary}</h2>
          <p>
            {career.bouts} professional bouts since{" "}
            {fights[fights.length - 1].year}, including{" "}
            {fights.filter((fight) => fight.title).length} title fights, marked
            here with a gold edge. Source:{" "}
            <a
              href="https://boxrec.com/en/box-pro/1048076"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              BoxRec
            </a>
          </p>
          <img
            className="photo"
            src={corner}
            width={1080}
            height={1350}
            alt="Kha rests in his corner between rounds of sparring, arms along the ropes and his back tattoo showing"
          />
        </div>

        <div className="record__years">
          {groupByYear(fights).map(([year, yearFights]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2 className="record__year" id={`year-${year}`}>
                {year}
              </h2>
              <ol>
                {yearFights.map((fight) => (
                  <BoutRow key={fight.id} fight={fight} />
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Record;
