import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pages, SITE_URL } from "../../data/site";
import { jumpTo, startSmoothScroll } from "../../lib/smoothScroll";

/** On each route change: scroll to the right place and update the page's search metadata. */
const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(startSmoothScroll, []);

  useEffect(() => {
    jumpTo(document.getElementById(window.location.hash.slice(1)) ?? 0);

    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages.find((entry) => entry.path === path) ?? pages[0];
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", SITE_URL + page.path);
  }, [pathname]);

  return null;
};

export default RouteEffects;
