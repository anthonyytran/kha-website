import { resultLabels, type Fight } from "../../data/fights";

const BoutRow = ({ fight }: { fight: Fight }) => {
  const { opponent, result, month, venue, title, rounds, weight, record, photo } =
    fight;

  const details = [
    rounds && `${rounds.ended} of ${rounds.scheduled} rounds`,
    weight,
  ].filter(Boolean);

  return (
    <li className={`bout bout--${result}`}>
      <p className="bout__result">
        <span className="bout__mark">{resultLabels[result]}</span>
        <span className="bout__record">{record}</span>
      </p>
      <div className="bout__main">
        <h3 className="bout__name display">{opponent}</h3>
        {title && <p className="bout__title">{title}</p>}
        <p className="bout__detail">
          {month}, {venue}
        </p>
        {details.length > 0 && (
          <p className="bout__detail">{details.join(", ")}</p>
        )}
        {photo && <img className="bout__photo" {...photo} loading="lazy" />}
      </div>
    </li>
  );
};

export default BoutRow;
