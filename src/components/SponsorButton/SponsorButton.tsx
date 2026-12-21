import { Link } from "react-router-dom";
import { Handshake } from "lucide-react";
import "./SponsorButton.css";

/** The site's main action. The black panel slides across when you point at it. */
const SponsorButton = () => (
  <Link to="/sponsors" className="sponsor-button">
    <span className="sponsor-button__label display">Sponsor Kha</span>
    <Handshake className="sponsor-button__icon" aria-hidden="true" />
  </Link>
);

export default SponsorButton;
