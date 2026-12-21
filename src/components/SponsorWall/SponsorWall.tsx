import "./SponsorWall.css";
import { sponsors } from "../../data/sponsors";

interface SponsorWallProps {
  showNames?: boolean;
}

/** Every sponsor at the same size. Pass showNames to print the name under each logo. */
const SponsorWall = ({ showNames = false }: SponsorWallProps) => (
  <ul className={`sponsor-wall${showNames ? " sponsor-wall--named" : ""}`}>
    {sponsors.map(({ name, logo }) => (
      <li key={name}>
        {logo ? (
          <img
            src={logo}
            alt={showNames ? "" : name}
            width={480}
            height={240}
            loading="lazy"
          />
        ) : (
          <span className="sponsor-wall__wordmark" aria-hidden={showNames}>
            {name}
          </span>
        )}
        {showNames && <span className="sponsor-wall__name">{name}</span>}
      </li>
    ))}
  </ul>
);

export default SponsorWall;
