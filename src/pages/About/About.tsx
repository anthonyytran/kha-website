import { Link } from "react-router-dom";
import "./About.css";
import belt from "../../assets/photos/belt.webp";
import khaBack from "../../assets/photos/kha-back.webp";
import { fights } from "../../data/fights";

const debut = fights[fights.length - 1];

const facts = [
  { label: "From", value: "Melbourne" },
  { label: "Gym", value: "Northern Boxing Academy" },
  { label: "Weight class", value: "Minimumweight" },
  { label: "Professional since", value: `${debut.month} ${debut.year}` },
];

const honours = [
  { name: "Australian minimumweight title", detail: "December 2025" },
  { name: "Australian light flyweight title", detail: "April 2025" },
  { name: "Victorian Gold champion", detail: "Light flyweight" },
  { name: "Victorian Silver champion", detail: "Light flyweight" },
  { name: "Fight of the Night", detail: "Three times" },
];

const About = () => (
  <>
    <section className="about-head" data-theme="light">
      <div className="about-head__text">
        <h1 className="display">He started young</h1>
        <p>
          Kha Lu came to boxing with a passion for the sport and a determination
          to push past his limits. He has trained under some of the best coaches
          and faced talented fighters at home and overseas.
        </p>
      </div>
      <img
        src={khaBack}
        width={1000}
        height={1005}
        alt="Kha from behind, gloves out wide on the ropes, with a large tattoo across his shoulders"
      />
    </section>

    <section className="about-facts" data-theme="blue">
      <dl>
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="display display--small">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="about-honours" data-theme="dark">
      <img
        src={belt}
        width={620}
        height={674}
        alt="Kha smiles in the ring with the championship belt on his shoulder, beside a man holding a trophy"
        loading="lazy"
      />
      <div>
        <h2 className="display">Titles and honours</h2>
        <p>
          He fought for a world title in his eighth professional bout and has
          won two Australian titles since.
        </p>
        <ul>
          {honours.map(({ name, detail }) => (
            <li key={name}>
              <h3 className="display display--small">{name}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
        <Link to="/record" className="button">
          See every fight
        </Link>
      </div>
    </section>
  </>
);

export default About;
