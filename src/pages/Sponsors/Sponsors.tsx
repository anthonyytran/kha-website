import { Mail } from "lucide-react";
import "./Sponsors.css";
import ring from "../../assets/photos/ring.webp";
import SponsorWall from "../../components/SponsorWall/SponsorWall";
import Waistband from "../../components/Waistband/Waistband";
import { instagram, sponsorEmailUrl } from "../../data/site";
import { sponsors } from "../../data/sponsors";

const Sponsors = () => (
  <>
    <Waistband>Sponsors</Waistband>

    <section className="section">
      <div className="sponsors-intro">
        <h2>{sponsors.length} businesses back Kha</h2>
        <div className="stack">
          <p>
            Their support covers camps, medicals, travel and everything else
            it takes to fight at national level.
          </p>
          <div className="actions">
            <a href="#sponsor-kha" className="button">
              Sponsor Kha
            </a>
          </div>
        </div>
      </div>
      <SponsorWall showNames />
    </section>

    <section className="section section--satin" id="sponsor-kha">
      <div className="sponsors-offer">
        <div className="stack">
          <h2>Put your logo on the next fight</h2>
          <dl>
            <dt>Fight night branding</dt>
            <dd>
              Your logo on fight shorts, walkout gear and corner apparel, seen
              live and on broadcast.
            </dd>
            <dt>Social and content</dt>
            <dd>
              Dedicated posts, training footage and fight-week coverage across
              Kha&rsquo;s channels.
            </dd>
          </dl>
          <p>Get in touch and Kha will send you the partnership deck.</p>
          <div className="actions">
            <a href={sponsorEmailUrl} className="button">
              <Mail size={20} aria-hidden="true" />
              Email Kha
            </a>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Message on Instagram
            </a>
          </div>
        </div>
        <img
          className="photo"
          src={ring}
          width={400}
          height={500}
          alt="The referee raises Kha's hand after a win. Sponsor logos are printed on his fringed shorts."
          loading="lazy"
        />
      </div>
    </section>
  </>
);

export default Sponsors;
