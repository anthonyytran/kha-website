export const SITE_URL = "https://khalu.com.au";

export type Theme = "light" | "dark" | "blue";

interface Page {
  path: string;
  label: string;
  title: string;
  description: string;
  opensOn: Theme; // the ground at the top of the page, for the header's first colour
}

export const pages: Page[] = [
  {
    path: "/",
    label: "Home",
    title: "Kha Lu | Professional Boxer, Melbourne",
    description:
      "Official website of Kha Lu, professional boxer from Melbourne and two-time Australian champion. Fight record, sponsorship and training.",
    opensOn: "light",
  },
  {
    path: "/about",
    label: "About",
    title: "About Kha Lu | Two-Time Australian Champion Boxer",
    description:
      "Kha Lu turned professional in 2022, fought for a world title in his eighth bout and won two Australian titles in 2025. Read his story.",
    opensOn: "light",
  },
  {
    path: "/record",
    label: "Record",
    title: "Kha Lu Fight Record | Every Professional Bout",
    description:
      "Every professional bout Kha Lu has fought since his debut in March 2022, with opponents, results, venues and titles.",
    opensOn: "dark",
  },
  {
    path: "/sponsors",
    label: "Sponsors",
    title: "Sponsor Kha Lu | Professional Boxer, Melbourne",
    description:
      "Meet the businesses that back Melbourne boxer Kha Lu, a two-time Australian champion, and get in touch about sponsoring him.",
    opensOn: "light",
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact Kha Lu | Boxing Training and Sponsorship",
    description:
      "Message Kha Lu on Instagram or send him an email about one-on-one boxing training in Melbourne, coaching or sponsorship.",
    opensOn: "dark",
  },
];

export const instagram = {
  handle: "@_khalu",
  url: "https://www.instagram.com/_khalu/",
};

export const tiktok = {
  handle: "@_kha.lu",
  url: "https://www.tiktok.com/@_kha.lu",
};

/** Shown under "Train with Kha". Leave a line out until it is confirmed. */
export const training: {
  location: string;
  mapUrl?: string; // Google Maps link. Without one, the location is plain text.
  duration?: string; // for example "60-minute private sessions"
} = {
  location: "Northern Boxing Academy, Melbourne",
};

export const email = "Khalu01@hotmail.com";
export const sponsorEmailUrl = `mailto:${email}?subject=${encodeURIComponent(
  "Sponsoring Kha Lu"
)}`;
