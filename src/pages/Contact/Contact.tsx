import { Link } from "react-router-dom";
import "./Contact.css";
import headphones from "../../assets/photos/headphones.webp";
import Waistband from "../../components/Waistband/Waistband";
import { email, instagram, tiktok } from "../../data/site";

const channels = [
  { label: "Instagram", value: instagram.handle, url: instagram.url },
  { label: "Email", value: email, url: `mailto:${email}` },
  { label: "TikTok", value: tiktok.handle, url: tiktok.url },
];

const Contact = () => (
  <>
    <Waistband>Contact</Waistband>

    <section className="section">
      <div className="contact">
        <div className="stack">
          <h2>Talk to Kha directly</h2>
          <p>
            Message him on Instagram or send an email about sponsorship, media
            requests, event bookings or personal training.
          </p>
          <ul className="contact__channels">
            {channels.map(({ label, value, url }) => (
              <li key={label}>
                <a
                  href={url}
                  {...(url.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  <span className="contact__label">{label}</span>
                  <span className="contact__value">{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <p>
            Thinking about sponsoring?{" "}
            <Link to="/sponsors#sponsor-kha" className="text-link">
              See what sponsors receive
            </Link>
          </p>
        </div>
        <img
          className="photo"
          src={headphones}
          width={1080}
          height={1080}
          alt="Kha sits in the gym with headphones on and his hands wrapped"
        />
      </div>
    </section>
  </>
);

export default Contact;
