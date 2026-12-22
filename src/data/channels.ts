import { EmailIcon, InstagramIcon, TikTokIcon } from "../components/Icons/Icons";
import { email, instagram, tiktok } from "./site";

/** Every way to reach Kha, in the order he prefers. */
export const channels = [
  { name: "Instagram", ...instagram, Icon: InstagramIcon },
  { name: "TikTok", ...tiktok, Icon: TikTokIcon },
  { name: "Email", handle: email, url: `mailto:${email}`, Icon: EmailIcon },
];

/** Social sites open in a new tab. Email opens the visitor's mail app. */
export const linkProps = (url: string) =>
  url.startsWith("mailto:")
    ? { href: url }
    : { href: url, target: "_blank", rel: "noopener noreferrer" };
