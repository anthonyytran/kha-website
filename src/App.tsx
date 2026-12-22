import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import RouteEffects from "./components/RouteEffects/RouteEffects";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Record from "./pages/Record/Record";
import Sponsors from "./pages/Sponsors/Sponsors";
import Contact from "./pages/Contact/Contact";

const Main = () => {
  const { pathname } = useLocation();

  return (
    // The key restarts the page fade when the route changes
    <main id="main" className="page" key={pathname} tabIndex={-1}>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/record" element={<Record />} />
        <Route path="/sponsors" element={<Sponsors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  );
};

/** Needs a router around it: one for the browser in main.tsx, one for the build in prerender.tsx. */
const App = () => (
  <>
    <a className="skip-link" href="#main">
      Skip to content
    </a>
    <RouteEffects />
    <Navbar />
    <Main />
    <Footer />
  </>
);

export default App;
