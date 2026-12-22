import "./Sponsors.css";
import RingCorner from "./RingCorner";
import SponsorLogo from "../../components/SponsorLogo/SponsorLogo";
import { sponsors } from "../../data/sponsors";

const Sponsors = () => (
  <>
    <section className="section section--first" data-theme="light">
      <div className="sponsors-head">
        <h1 className="display">
          {sponsors.length} businesses in Kha&rsquo;s corner
        </h1>
        <p>
          Support covers camps, medicals, travel and everything else it takes to
          fight at this level.
        </p>
        <p>
          Partnership opportunities can include fight-night branding, social
          media features and behind-the-scenes content.
        </p>
      </div>
      <ul className="sponsors-grid">
        {sponsors.map((sponsor) => (
          <li key={sponsor.name}>
            <SponsorLogo sponsor={sponsor} />
          </li>
        ))}
        <li>
          <a href="#sponsor-kha" className="display display--small">
            Your logo here
          </a>
        </li>
      </ul>
    </section>

    <RingCorner />
  </>
);

export default Sponsors;
