import { Link } from "react-router-dom";
import "./About.css";
import guard from "../../assets/photos/guard.webp";
import team from "../../assets/photos/team.webp";
import Waistband from "../../components/Waistband/Waistband";
import { career, fights } from "../../data/fights";

const debut = fights[fights.length - 1];

const facts = [
  { label: "Fights out of", value: "Melbourne, Australia" },
  { label: "Gym", value: "Lionsden" },
  { label: "Weight classes", value: "Minimumweight and light flyweight" },
  { label: "Professional debut", value: `${debut.month} ${debut.year}` },
  { label: "Professional record", value: career.record },
];

const honours = [
  { name: "Australian minimumweight title", detail: "Won December 2025" },
  { name: "Australian light flyweight title", detail: "Won April 2025" },
  { name: "Victorian Gold light flyweight champion" },
  { name: "Victorian Silver light flyweight champion" },
  { name: "Fight of the Night", detail: "Three times" },
];

const About = () => (
  <>
    <Waistband>About</Waistband>

    <section className="section">
      <div className="about-story">
        <div className="stack">
          <h2>Raised at Lionsden</h2>
          <p>
            Kha Lu is a professional boxer fighting out of Australia. He started
            young, driven by a passion for the sport and a determination to push
            past his limits.
          </p>
          <p>
            He has trained under some of the best coaches and faced talented
            fighters at home and overseas. He still represents Lionsden, his
            childhood gym.
          </p>
          <dl className="about-facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          className="photo"
          src={team}
          width={1080}
          height={1346}
          alt="Kha in the ring with his gloves around his neck, surrounded by three members of his Lionsden team"
        />
      </div>
    </section>

    <section className="section section--satin">
      <div className="about-honours">
        <img
          className="photo"
          src={guard}
          width={1080}
          height={1080}
          alt="Kha in the training ring with his gloves raised"
          loading="lazy"
        />
        <div>
          <h2>Titles and honours</h2>
          <ul>
            {honours.map(({ name, detail }) => (
              <li key={name}>
                <h3>{name}</h3>
                {detail && <p>{detail}</p>}
              </li>
            ))}
          </ul>
          <Link to="/record" className="text-link">
            See his fight record
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default About;
