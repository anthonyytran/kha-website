import "./SponsorLogo.css";
import type { Sponsor } from "../../data/sponsors";

/** Logos are drawn in white and turned black here for light backgrounds. */
const SponsorLogo = ({ sponsor }: { sponsor: Sponsor }) =>
  sponsor.logo ? (
    <img
      className="sponsor-logo"
      src={sponsor.logo}
      alt={sponsor.name}
      width={480}
      height={240}
      loading="lazy"
    />
  ) : (
    <span className="sponsor-logo sponsor-logo--text">{sponsor.name}</span>
  );

export default SponsorLogo;
