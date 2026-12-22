import { Link, useLocation } from "react-router-dom";
import "./Footer.css";
import { channels, linkProps } from "../../data/channels";
import { pages } from "../../data/site";

const Footer = () => {
  // The contact page is already a list of these links
  const showChannels = useLocation().pathname.replace(/\/$/, "") !== "/contact";

  return (
    <footer className="footer" data-theme="dark">
      {showChannels && (
        <ul className="footer__channels">
          {channels.map(({ name, handle, url, Icon }) => (
            <li key={name}>
              <a {...linkProps(url)}>
                <Icon className="footer__icon" />
                <span>
                  <span className="footer__name">{name}</span>
                  <span className="footer__handle">{handle}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="footer__base">
        <nav aria-label="Footer">
          <ul className="footer__pages">
            {pages.map(({ path, label }) => (
              <li key={path}>
                <Link to={path}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* The saved page can be from last year, which is fine */}
        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Kha Lu</p>
      </div>
    </footer>
  );
};

export default Footer;
