import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Navbar.css";
import logo from "../../assets/brand/logo.webp";
import { pages } from "../../data/site";

const Navbar = () => {
  const menuRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const closeMenu = () => menuRef.current?.close();

  useEffect(closeMenu, [pathname]);

  // The menu only exists on small screens, so close it if the window grows
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 700px)");
    wide.addEventListener("change", closeMenu);
    return () => wide.removeEventListener("change", closeMenu);
  }, []);

  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo">
        <img src={logo} alt="Kha Lu, home" width={480} height={250} />
      </Link>

      <nav className="navbar__links" aria-label="Main">
        {pages.slice(1).map(({ path, label }) => (
          <NavLink key={path} to={path}>
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        className="navbar__toggle"
        aria-haspopup="dialog"
        onClick={() => menuRef.current?.showModal()}
      >
        Menu
        <Menu aria-hidden="true" />
      </button>

      {/* A native dialog handles Escape, focus and the page behind it */}
      <dialog ref={menuRef} className="menu" aria-label="Menu">
        <button type="button" className="navbar__toggle" onClick={closeMenu}>
          Close
          <X aria-hidden="true" />
        </button>
        <nav aria-label="Main">
          {pages.map(({ path, label }) => (
            <NavLink key={path} to={path} end onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
        </nav>
      </dialog>
    </header>
  );
};

export default Navbar;
