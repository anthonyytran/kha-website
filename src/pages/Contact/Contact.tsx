import { ArrowUpRight } from "lucide-react";
import "./Contact.css";
import headphones from "../../assets/photos/headphones.webp";
import { linkProps } from "../../data/channels";
import { email, instagram, sponsorEmailUrl, tiktok } from "../../data/site";

const enquiries = [
  { name: "Train with Kha", action: "Message on Instagram", url: instagram.url },
  { name: "Sponsorships", action: "Email Kha", url: sponsorEmailUrl },
];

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
      <h1 className="display">
        <span>Contact </span>
        <span>Kha Lu</span>
      </h1>
      <ul>
        {enquiries.map(({ name, action, url }) => (
          <li key={name}>
            <a className="contact__enquiry" {...linkProps(url)}>
              <span className="display display--small">{name} </span>
              <span className="contact__action">{action}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <div className="contact__more">
        <a className="contact__email" {...linkProps(`mailto:${email}`)}>
          {email}
        </a>
        <a {...linkProps(tiktok.url)}>
          Follow on TikTok
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
