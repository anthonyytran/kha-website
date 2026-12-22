import { Link, useLocation } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import "./Footer.css";
import { channels, linkProps } from "../../data/channels";
import { pages } from "../../data/site";
import { scrollToTop } from "../../lib/smoothScroll";
import Monogram from "../Monogram/Monogram";

const BackToTop = ({ className = "" }) => (
  <button type="button" className={`footer__top ${className}`} onClick={scrollToTop}>
    Back to top
    <ArrowUp aria-hidden="true" />
  </button>
);

const Footer = () => {
  // The contact page is already a list of these links
  const compact = useLocation().pathname.replace(/\/$/, "") === "/contact";

  return (
    <footer
      className={`footer${compact ? " footer--compact" : ""}`}
      data-theme="dark"
    >
      <div className="footer__main">
        <Link to="/" className="footer__logo" aria-label="Kha Lu, home">
          <Monogram />
        </Link>
        {/* Beside the logo on small screens and on Contact, otherwise in the last
            row. Only one is ever displayed, so the tab order matches the layout. */}
        <BackToTop className={compact ? "" : "footer__top--narrow"} />
        {!compact && (
          <ul className="footer__channels">
            {channels.map(({ name, handle, url }) => (
              <li key={name}>
                <a {...linkProps(url)}>
                  <span className="footer__name display">{name}</span>
                  <ArrowUpRight aria-hidden="true" />
                  <span className="footer__handle">{handle}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="footer__base">
        <nav aria-label="Footer">
          <ul className="footer__pages">
            {pages.slice(1).map(({ path, label }) => (
              <li key={path}>
                <Link to={path}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {!compact && <BackToTop className="footer__top--wide" />}
        {/* The saved page can be from last year, which is fine */}
        <p className="footer__copyright" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} Kha Lu
        </p>
      </div>
    </footer>
  );
};

export default Footer;
