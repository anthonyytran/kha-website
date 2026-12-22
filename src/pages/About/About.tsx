import "./About.css";
import belt from "../../assets/photos/belt.webp";
import meetKha from "../../assets/photos/meet-kha.webp";
import ringTeam from "../../assets/photos/ring-team.webp";
import RecordLink from "../../components/RecordLink/RecordLink";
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
        <h1 className="display">
          <span>Meet </span>
          <span>Kha Lu</span>
        </h1>
        <p>
          Kha is a two-time Australian champion, with titles in two weight
          divisions. He fought for the IBO world minimumweight title in just his
          eighth professional bout, then won both Australian titles in 2025.
        </p>
      </div>
      <img
        src={meetKha}
        width={900}
        height={675}
        alt="Kha Lu celebrates in the ring as the referee raises his hand"
      />
    </section>

    <section className="about-facts" data-theme="light">
      <dl>
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="display display--small">{value}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="about-corner" data-theme="dark">
      <h2 className="display">In his corner</h2>
      <img
        src={ringTeam}
        width={1616}
        height={1080}
        alt="Kha in the ring with four people behind him and blue gloves resting on the ropes"
        loading="lazy"
      />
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
        <ul>
          {honours.map(({ name, detail }) => (
            <li key={name}>
              <h3 className="display display--small">{name}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
        <RecordLink />
      </div>
    </section>

    <section className="about-video" data-theme="dark">
      <h2 className="display">Fight night</h2>
      <video
        src="/video/fight-night.mp4"
        poster="/video/fight-night-poster.webp"
        width={1600}
        height={900}
        preload="none"
        controls
        muted
        playsInline
        aria-label="Kha has his hands wrapped, walks to the ring and boxes. No sound."
      />
    </section>
  </>
);

export default About;
