import a1 from "../assets/sponsors/a1.webp";
import ait from "../assets/sponsors/ait.webp";
import bosker from "../assets/sponsors/bosker.webp";
import boxingLab from "../assets/sponsors/boxing-lab.webp";
import dynamicTherapy from "../assets/sponsors/dynamic-therapy.webp";
import elitist from "../assets/sponsors/elitist.webp";
import greeneflicks from "../assets/sponsors/greeneflicks.webp";
import jig from "../assets/sponsors/jig.webp";
import marsh from "../assets/sponsors/marsh.webp";
import mtk from "../assets/sponsors/mtk.webp";
import nimbus from "../assets/sponsors/nimbus.webp";
import northernBoxing from "../assets/sponsors/northern-boxing.webp";
import rephaze from "../assets/sponsors/rephaze.webp";
import studio25 from "../assets/sponsors/studio25.webp";
import visitint from "../assets/sponsors/visitint.webp";
import zone22 from "../assets/sponsors/zone22.webp";

export interface Sponsor {
  name: string;
  logo?: string; // white logo on transparent, 480x240. Without one, the name is set in type.
}

// All sponsors are equal: same size, no tiers.
export const sponsors: Sponsor[] = [
  { name: "Elitist", logo: elitist },
  { name: "VisiTint", logo: visitint },
  { name: "Marsh", logo: marsh },
  { name: "Bosker", logo: bosker },
  { name: "Northern Boxing Academy", logo: northernBoxing },
  { name: "Nimbus Studios", logo: nimbus },
  { name: "Greene Agency", logo: greeneflicks },
  { name: "Studio 25", logo: studio25 },
  { name: "Re:Phaze", logo: rephaze },
  { name: "Dynamic Therapy", logo: dynamicTherapy },
  { name: "Australian IT Group", logo: ait },
  { name: "The Boxing Lab", logo: boxingLab },
  { name: "JIG Construction Group", logo: jig },
  { name: "MTK Sons", logo: mtk },
  { name: "Zone 22 Recovery", logo: zone22 },
  { name: "A1 Sideloader Service", logo: a1 },
  { name: "Westend Construction & Renovation" },
];
