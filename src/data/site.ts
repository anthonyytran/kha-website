export const SITE_URL = "https://khalu.com.au";

interface Page {
  path: string;
  label: string;
  title: string;
  description: string;
}

export const pages: Page[] = [
  {
    path: "/",
    label: "Home",
    title: "Kha Lu | Professional Boxer",
    description:
      "Official website of Kha Lu, professional boxer from Melbourne and two-time Australian champion. Fight record, sponsorship and training.",
  },
  {
    path: "/about",
    label: "About",
    title: "About Kha Lu | Professional Boxer",
    description:
      "Kha Lu is a professional boxer from Melbourne, fighting out of Northern Boxing Academy. Read about his career and titles.",
  },
  {
    path: "/record",
    label: "Record",
    title: "Fight Record | Kha Lu",
    description:
      "Every professional bout Kha Lu has fought, with results, venues and titles.",
  },
  {
    path: "/sponsors",
    label: "Sponsors",
    title: "Sponsors | Kha Lu",
    description:
      "Meet the businesses that back professional boxer Kha Lu, and get in touch about sponsoring him.",
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact Kha Lu | Training, Coaching and Sponsorship",
    description:
      "Message Kha Lu on Instagram or send him an email about personal training, coaching or sponsorship.",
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

export const email = "Khalu01@hotmail.com";
export const sponsorEmailUrl = `mailto:${email}?subject=${encodeURIComponent(
  "Sponsoring Kha Lu"
)}`;
