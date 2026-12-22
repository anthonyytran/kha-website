import { Plus } from "lucide-react";
import { resultLabels, type Fight } from "../../data/fights";

/** One line per bout. It opens to show whatever else is confirmed about it. */
const BoutRow = ({ fight }: { fight: Fight }) => {
  const { opponent, result, month, year, venue, title, rounds, weight, record, photo } =
    fight;

  const facts = [
    ["Date", `${month} ${year}`],
    ["Venue", venue],
    ["Rounds", rounds && `${rounds.ended} of ${rounds.scheduled}`],
    ["Weight", weight],
  ].filter(([, value]) => value);

  return (
    <li>
      <details className={`bout bout--${result}`}>
        <summary className="bout__line">
          <span className="bout__month">{month.slice(0, 3)} </span>
          <span className="bout__result">{resultLabels[result]} </span>
          <span className="bout__who">
            <h3 className="bout__name display">{opponent}</h3>
            {title && <span className="bout__title">{title}</span>}
          </span>
          <span className="bout__record">
            <span className="visually-hidden">Record after this fight: </span>
            {record}
          </span>
          <Plus aria-hidden="true" />
        </summary>
        <div className="bout__more">
          <dl className="bout__facts">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {photo && <img className="bout__photo" {...photo} loading="lazy" />}
        </div>
      </details>
    </li>
  );
};

export default BoutRow;
