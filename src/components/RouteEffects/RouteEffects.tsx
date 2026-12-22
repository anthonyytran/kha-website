import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { pages, SITE_URL } from "../../data/site";
import {
  loadedFromHistory,
  openEntry,
  recordPosition,
  trackScroll,
} from "../../lib/scrollHistory";
import { jumpTo, startSmoothScroll } from "../../lib/smoothScroll";

// React warns about layout effects while the build draws the pages
const useBeforePaint = typeof document === "undefined" ? useEffect : useLayoutEffect;

/** On each route change: scroll to the right place and update the page's search metadata. */
const RouteEffects = () => {
  const { key, pathname, hash } = useLocation();
  const navigation = useNavigationType();
  const lastPath = useRef<string>();

  // Back and forward return to where that page was left. New visits start at the
  // top, or at the hash. Before paint, so the wrong part of the page never shows.
  useBeforePaint(() => {
    const isFirst = lastPath.current === undefined;
    const isSamePage = lastPath.current === pathname;
    lastPath.current = pathname;

    const isReturn = isFirst ? loadedFromHistory() : navigation === "POP";
    const left = openEntry(key + pathname + hash);
    // A click on a hash link also counts as POP, and the link does its own scrolling
    if (isReturn && isSamePage && hash) return;
    if (isReturn && left !== undefined) {
      jumpTo(left);
      if (isFirst) {
        // The page changes height when its fonts arrive. Until then the browser
        // must not adjust the position, so any change is the visitor scrolling.
        const { style } = document.documentElement;
        const landed = window.scrollY;
        style.overflowAnchor = "none";
        document.fonts.ready.then(() => {
          style.overflowAnchor = "";
          if (window.scrollY === landed) jumpTo(left);
        });
      }
    } else jumpTo(document.getElementById(hash.slice(1)) ?? 0);
    recordPosition(); // opening at the top fires no scroll event
  }, [key, pathname, hash, navigation]);

  useEffect(startSmoothScroll, []);
  useEffect(trackScroll, []);

  useEffect(() => {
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
