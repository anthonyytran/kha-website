import pressureCleaning360 from "../assets/sponsors/360-pressure-cleaning.svg";
import a1 from "../assets/sponsors/a1.webp";
import ait from "../assets/sponsors/ait.webp";
import biayMedia from "../assets/sponsors/biay-media.svg";
import blissfulBowls from "../assets/sponsors/blissful-bowls.svg";
import bosker from "../assets/sponsors/bosker.webp";
import dynamicTherapy from "../assets/sponsors/dynamic-therapy.webp";
import eatWellFeelWell from "../assets/sponsors/eat-well-feel-well.svg";
import elitist from "../assets/sponsors/elitist.webp";
import greeneflicks from "../assets/sponsors/greeneflicks.webp";
import jig from "../assets/sponsors/jig.webp";
import kaos from "../assets/sponsors/kaos.svg";
import marsh from "../assets/sponsors/marsh.webp";
import mtk from "../assets/sponsors/mtk.webp";
import nimbus from "../assets/sponsors/nimbus.webp";
import northernBoxing from "../assets/sponsors/northern-boxing.webp";
import rephaze from "../assets/sponsors/rephaze.webp";
import studio25 from "../assets/sponsors/studio25.webp";
import theCoreState from "../assets/sponsors/the-core-state.svg";
import westend from "../assets/sponsors/westend.svg";
import yammy from "../assets/sponsors/yammy.svg";
import zone22 from "../assets/sponsors/zone22.webp";

export interface Sponsor {
  name: string;
  logo?: string; // white logo on transparent, in a 480x240 frame. Without one, the name is set in type.
}

// All sponsors are equal: same size, no tiers.
export const sponsors: Sponsor[] = [
  { name: "Elitist", logo: elitist },
  { name: "Marsh", logo: marsh },
  { name: "Bosker", logo: bosker },
  { name: "Northern Boxing Academy", logo: northernBoxing },
  { name: "Nimbus Studios", logo: nimbus },
  { name: "Greene Agency", logo: greeneflicks },
  { name: "Studio 25", logo: studio25 },
  { name: "Re:Phaze", logo: rephaze },
  { name: "Dynamic Therapy", logo: dynamicTherapy },
  { name: "Australian IT Group", logo: ait },
  { name: "JIG Construction Group", logo: jig },
  { name: "MTK Sons", logo: mtk },
  { name: "Zone 22 Recovery", logo: zone22 },
  { name: "A1 Sideloader Service", logo: a1 },
  { name: "Westend Construction & Renovation", logo: westend },
  { name: "YAMMY", logo: yammy },
  { name: "KAOS", logo: kaos },
  { name: "Eat Well Feel Well Nutrition", logo: eatWellFeelWell },
  { name: "360 Pressure Cleaning", logo: pressureCleaning360 },
  { name: "Blissful Bowls", logo: blissfulBowls },
  { name: "The Core State", logo: theCoreState },
  { name: "BIAY Media", logo: biayMedia },
];
