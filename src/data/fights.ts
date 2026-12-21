// Source: https://boxrec.com/en/box-pro/1048076
// To add a bout, put it at the top of `bouts`. Every total, running record
// and chart on the site is calculated from this list.

export type Result = "W" | "L" | "D";

interface Bout {
  opponent: string;
  result: Result;
  month: string;
  year: number;
  venue: string;
  title?: string; // title on the line, if any
  rounds?: { ended: number; scheduled: number }; // leave out if not confirmed
  weight?: string; // leave out if not confirmed
}

export interface Fight extends Bout {
  id: number; // 1 is his professional debut
  record: string; // W-L-D after this bout
}

const PAVILION = "The Melbourne Pavilion, Flemington";

const bouts: Bout[] = [
  {
    opponent: "Wutthichai Montri",
    result: "L",
    month: "December",
    year: 2026,
    venue: PAVILION,
  },
  {
    opponent: "Ratiphong Khamthao",
    result: "W",
    month: "October",
    year: 2026,
    venue: PAVILION,
  },
  {
    opponent: "Renden Oppas",
    result: "L",
    month: "April",
    year: 2026,
    venue: PAVILION,
    rounds: { ended: 8, scheduled: 8 },
    weight: "Minimumweight",
  },
  {
    opponent: "Ratiphong Khamthao",
    result: "W",
    month: "December",
    year: 2025,
    venue: PAVILION,
    title: "Vacant Australian minimumweight title",
    weight: "Minimumweight",
  },
  {
    opponent: "Simon Za Thang",
    result: "L",
    month: "August",
    year: 2025,
    venue: PAVILION,
    title: "Australian light flyweight title",
  },
  {
    opponent: "Daniel Anderson",
    result: "W",
    month: "April",
    year: 2025,
    venue: PAVILION,
    title: "Vacant Australian light flyweight title",
    rounds: { ended: 10, scheduled: 10 },
    weight: "47.29 kg",
  },
  {
    opponent: "Katsunari Takayama",
    result: "L",
    month: "December",
    year: 2024,
    venue: "Barangay Bula, General Santos City, Philippines",
    title: "IBO world minimumweight title",
    rounds: { ended: 12, scheduled: 12 },
    weight: "47.29 kg",
  },
  {
    opponent: "Watcharin Buacharoen",
    result: "W",
    month: "March",
    year: 2024,
    venue: PAVILION,
    rounds: { ended: 5, scheduled: 5 },
    weight: "48.31 kg",
  },
  {
    opponent: "Thoedkiad Weerachon",
    result: "W",
    month: "December",
    year: 2023,
    venue: PAVILION,
    rounds: { ended: 3, scheduled: 6 },
    weight: "46.49 kg",
  },
  {
    opponent: "Oatkowit Kamlangcharoey",
    result: "W",
    month: "September",
    year: 2023,
    venue: PAVILION,
    rounds: { ended: 1, scheduled: 6 },
    weight: "46.49 kg",
  },
  {
    opponent: "Sirachat Soising",
    result: "W",
    month: "March",
    year: 2023,
    venue: PAVILION,
    rounds: { ended: 2, scheduled: 4 },
    weight: "47.85 kg",
  },
  {
    opponent: "Gerttipong Kumsahwat",
    result: "W",
    month: "December",
    year: 2022,
    venue: PAVILION,
    rounds: { ended: 6, scheduled: 6 },
    weight: "47.06 kg",
  },
  {
    opponent: "Gerttipong Kumsahwat",
    result: "W",
    month: "August",
    year: 2022,
    venue: PAVILION,
    rounds: { ended: 4, scheduled: 4 },
    weight: "49.33 kg",
  },
  {
    opponent: "Prakob Nuankaew",
    result: "W",
    month: "March",
    year: 2022,
    venue: PAVILION,
    rounds: { ended: 4, scheduled: 4 },
    weight: "50.58 kg",
  },
];

const tally = (list: Bout[]) => {
  const count = (result: Result) =>
    list.filter((bout) => bout.result === result).length;
  return { wins: count("W"), losses: count("L"), draws: count("D") };
};

/** Every professional bout, newest first. */
export const fights: Fight[] = bouts.map((bout, index) => {
  const { wins, losses, draws } = tally(bouts.slice(index));
  return {
    ...bout,
    id: bouts.length - index,
    record: `${wins}-${losses}-${draws}`,
  };
});

const totals = tally(bouts);

export const career = {
  ...totals,
  bouts: bouts.length,
  record: `${totals.wins}-${totals.losses}-${totals.draws}`,
  /** "10 wins, 4 losses", with draws added only if he has any */
  summary: [
    `${totals.wins} wins`,
    `${totals.losses} losses`,
    ...(totals.draws ? [`${totals.draws} draws`] : []),
  ].join(", "),
};

export const resultLabels: Record<Result, string> = {
  W: "Win",
  L: "Loss",
  D: "Draw",
};

/** Groups bouts by year, keeping the order they arrive in. */
export const groupByYear = (list: Fight[]) => {
  const years = new Map<number, Fight[]>();
  for (const fight of list) {
    years.set(fight.year, [...(years.get(fight.year) ?? []), fight]);
  }
  return [...years.entries()];
};
