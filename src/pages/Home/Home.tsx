import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import "./Home.css";
import victory from "../../assets/photos/victory.webp";
import victorySmall from "../../assets/photos/victory-small.webp";
import sparring from "../../assets/photos/sparring.webp";
import ResultStrip from "../../components/ResultStrip/ResultStrip";
import SponsorWall from "../../components/SponsorWall/SponsorWall";
import TrainingVideo from "../../components/TrainingVideo/TrainingVideo";
import Waistband from "../../components/Waistband/Waistband";
import { career } from "../../data/fights";
import { instagram } from "../../data/site";
import { sponsors } from "../../data/sponsors";

const Home = () => (
  <>
    {/* The photo stops where Kha's real waistband starts, and the h1 takes its place */}
    <section className="hero">
      <div className="hero__stage">
        <picture>
          <source
            media="(max-width: 699px)"
            srcSet={victorySmall}
            width={640}
            height={775}
          />
          <img
            className="hero__photo"
            src={victory}
            width={1080}
            height={1090}
            alt="Kha shouts in celebration in the ring, both fists raised and his gloves hanging around his neck"
          />
        </picture>
      </div>
      <Waistband size="hero">Kha Lu</Waistband>
      <div className="hero__intro">
        <p className="hero__line">Two-time Australian champion</p>
        <div className="actions">
          <Link to="/sponsors" className="button">
            Sponsor Kha
          </Link>
          <Link to="/record" className="text-link">
            See his fight record
          </Link>
        </div>
      </div>
    </section>

    {/* Directly under the waistband, where sponsors sit on his trunks */}
    <section className="section home-sponsors">
      <SponsorWall />
      <div className="home-sponsors__text">
        <h2>{sponsors.length} businesses in his corner</h2>
        <div className="stack">
          <p>
            Sponsors appear on Kha&rsquo;s fight shorts, walkout gear and
            corner apparel, seen live and on broadcast.
          </p>
          <Link to="/sponsors#sponsor-kha" className="text-link">
            What sponsors receive
          </Link>
        </div>
      </div>
    </section>

    <section className="section home-record">
      <div className="home-record__grid">
        <img
          className="photo home-record__photo"
          src={sparring}
          width={655}
          height={825}
          alt="Kha holds a tight guard while sparring"
          loading="lazy"
        />
        <div className="stack">
          <h2>{career.summary}</h2>
          <p>
            Kha won his first seven professional bouts, then fought for the IBO
            world minimumweight title in the Philippines. He has won two
            Australian titles since.
          </p>
          <ResultStrip />
          <Link to="/record" className="text-link">
            See every bout
          </Link>
        </div>
      </div>
    </section>

    <section className="section section--satin">
      <div className="home-training">
        <div className="stack">
          <h2>Train with Kha</h2>
          <p>
            Kha runs one-on-one boxing sessions for beginners learning the
            fundamentals and for experienced boxers refining their technique.
            Each session is built around your goals.
          </p>
          <div className="actions">
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <Instagram size={20} aria-hidden="true" />
              Message Kha to book
            </a>
          </div>
        </div>
        <TrainingVideo />
      </div>
    </section>
  </>
);

export default Home;
