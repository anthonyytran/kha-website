import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./RecordLink.css";

/** The way to the full fight record, used on Home and About. */
const RecordLink = () => (
  <Link to="/record" className="button record-link">
    See every fight
    <ArrowRight aria-hidden="true" />
  </Link>
);

export default RecordLink;
