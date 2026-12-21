import "./Sponsors.css";
import khaFront from "../../assets/photos/kha-front.webp";
import { EmailIcon, InstagramIcon } from "../../components/Icons/Icons";
import SponsorLogo from "../../components/SponsorLogo/SponsorLogo";
import { linkProps } from "../../data/channels";
import { instagram, sponsorEmailUrl } from "../../data/site";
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

    <section id="sponsor-kha" className="sponsor-kha" data-theme="blue">
      <div className="sponsor-kha__text">
        <h2 className="display">Get in his corner</h2>
        <p>
          Want to back Kha for his next fight? Send him an email or a message on
          Instagram.
        </p>
        <div className="actions">
          <a {...linkProps(sponsorEmailUrl)} className="button">
            <EmailIcon />
            Email Kha
          </a>
          <a {...linkProps(instagram.url)} className="button button--quiet">
            <InstagramIcon />
            Message Kha
          </a>
        </div>
      </div>
      <img
        src={khaFront}
        width={545}
        height={930}
        alt="Kha with his guard up"
        loading="lazy"
      />
    </section>
  </>
);

export default Sponsors;
