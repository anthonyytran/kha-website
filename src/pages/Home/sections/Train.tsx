import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import "./Train.css";
import { InstagramIcon } from "../../../components/Icons/Icons";
import TrainingVideo from "../../../components/TrainingVideo/TrainingVideo";
import { linkProps } from "../../../data/channels";
import { instagram, training } from "../../../data/site";

const Train = () => (
  <section className="train" data-theme="dark">
    <div className="train__text">
      <h2 className="train__title display">
        <span>Train </span>
        <span>with Kha</span>
      </h2>
      <p>
        One-on-one boxing sessions for beginners and experienced boxers looking
        to sharpen their technique.
      </p>
      <ul className="train__details">
        <li>
          <MapPin aria-hidden="true" />
          {training.mapUrl ? (
            <a {...linkProps(training.mapUrl)}>{training.location}</a>
          ) : (
            training.location
          )}
        </li>
        {training.duration && (
          <li>
            <Clock aria-hidden="true" />
            {training.duration}
          </li>
        )}
      </ul>
      <a {...linkProps(instagram.url)} className="train__book">
        <InstagramIcon />
        Message Kha to book
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
    <TrainingVideo />
  </section>
);

export default Train;
