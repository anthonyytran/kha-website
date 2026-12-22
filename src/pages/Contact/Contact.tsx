import "./Contact.css";
import headphones from "../../assets/photos/headphones.webp";
import { channels, linkProps } from "../../data/channels";

const Contact = () => (
  <section className="contact" data-theme="dark">
    <img
      className="contact__photo"
      src={headphones}
      width={1080}
      height={1080}
      alt="Kha sits in the gym with headphones on and his hands wrapped"
    />
    <div className="contact__text">
      <h1 className="display">Reach out directly</h1>
      <p>
        Reach out to me on Instagram or feel free to send me an email for
        personal training or coaching.
      </p>
    </div>
    <ul className="contact__channels">
      {channels.map(({ name, handle, url, Icon }) => (
        <li key={name}>
          <a {...linkProps(url)}>
            <Icon />
            <span className="display display--small">{name}</span>
            <span className="contact__handle">{handle}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default Contact;
