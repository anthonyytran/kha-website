import { Link } from "react-router-dom";
import "./Footer.css";
import { email, instagram, pages, tiktok } from "../../data/site";

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <nav aria-label="Footer">
        <ul className="footer__links">
          {pages.map(({ path, label }) => (
            <li key={path}>
              <Link to={path}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="footer__links">
        <li>
          <a href={instagram.url} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </li>
        <li>
          <a href={tiktok.url} target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
        </li>
        <li>
          <a href={`mailto:${email}`}>Email</a>
        </li>
      </ul>
      <p className="footer__copyright">
        &copy; {new Date().getFullYear()} Kha Lu. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
