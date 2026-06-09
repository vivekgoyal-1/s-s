/**
 * Single source of truth for the wedding.
 * Sourced from the couple's real invitation card & biodata.
 */

export const couple = {
  bride: {
    first: "Sweety",
    full: "Sweety Goyal",
    lineage: "Daughter of Smt. Madhu & Sh. Radhey Shyam Goyal",
    home: "Kalinga, Bhiwani, Haryana",
    note: "Botanist at heart, MBA by training — she brings warmth to every room she enters.",
  },
  groom: {
    first: "Shyam",
    full: "Shyam Singhal",
    lineage: "Son of Smt. Rekha & Sh. Naresh Singhal",
    home: "Bhiwani, Haryana",
    note: "Steady, soft-spoken and quietly generous — the calm to her colour.",
  },
  hashtag: "#SweetyKaShyam",
  monogram: "S✶S",
} as const;

/** RTC Palace, Bhiwani — Monday, 22 June 2026, 7:00 PM (IST) */
export const weddingDateISO = "2026-06-22T19:00:00+05:30";
export const weddingDate = {
  iso: weddingDateISO,
  long: "Monday, the Twenty-Second of June",
  year: "Two Thousand Twenty-Six",
  short: "22 . 06 . 2026",
  dayName: "Monday",
};

export const blessingLine = "॥ शुभ विवाह ॥";

/* ──────────────────────────── Timeline ──────────────────────────── */
export type WeddingEvent = {
  time: string;
  title: string;
  blurb: string;
  icon: EventIconName;
  feature?: boolean;
};
export type EventIconName =
  | "tilak"
  | "sangeet"
  | "kalash"
  | "diya"
  | "phere"
  | "baraat"
  | "garland"
  | "feast";

export type WeddingDay = {
  id: string;
  date: string;
  weekday: string;
  label: string;
  venue: { name: string; sub: string; city: string };
  events: WeddingEvent[];
};

export const timeline: WeddingDay[] = [
  {
    id: "day-one",
    date: "21 June 2026",
    weekday: "Sunday",
    label: "The Overture",
    venue: { name: "Shayrana Banquet", sub: "Crowne Plaza", city: "Bhiwani" },
    events: [
      {
        time: "6:00 PM",
        title: "God & Tika",
        blurb: "The ceremonial tilak that opens the celebrations with blessings.",
        icon: "tilak",
      },
      {
        time: "8:00 PM",
        title: "Sangeet",
        blurb: "An evening of music, dance and joy as both families come together.",
        icon: "sangeet",
      },
    ],
  },
  {
    id: "day-two",
    date: "22 June 2026",
    weekday: "Monday",
    label: "The Wedding Day",
    venue: { name: "RTC Palace", sub: "Dhana Road, Mini Bypass", city: "Bhiwani" },
    events: [
      {
        time: "10:00 AM",
        title: "Chaak Bhaat",
        blurb: "A cherished family ritual of togetherness to begin the day.",
        icon: "kalash",
      },
      {
        time: "11:00 AM",
        title: "Gaur Pooja",
        blurb: "Seeking the blessings of the divine for the union ahead.",
        icon: "diya",
      },
      {
        time: "Evening",
        title: "Wedding Ceremony",
        blurb: "The sacred saat phere — two souls, one promise, forever.",
        icon: "phere",
        feature: true,
      },
      {
        time: "7:15 PM",
        title: "Reception of Baraat",
        blurb: "Welcoming the groom's joyous procession to the palace gates.",
        icon: "baraat",
      },
      {
        time: "7:30 PM",
        title: "Dhukav",
        blurb: "The ceremonial welcome of the baraat with garlands and song.",
        icon: "garland",
      },
      {
        time: "8:15 PM onwards",
        title: "Dinner",
        blurb: "A royal feast under the Marwari night sky.",
        icon: "feast",
      },
    ],
  },
];

/* ──────────────────────────── Family ──────────────────────────── */
export const familyBlessings = {
  intro: "With the blessings of",
  elders: ["Sh. Radhey Shyam Goyal", "Sh. Ramesh Kumar Goyal"],
  closing: "Along with the entire Goyal family",
};

export const specialInvitation = {
  intro: "Awaiting you with love & excitement",
  names: ["Muskan", "Vandana", "Anshika", "Tanishka"],
};

export const compliments = {
  intro: "With warm compliments",
  names: ["Naveen Goyal", "Manish Goyal", "Vivek Goyal"],
};

/* ──────────────────────────── Venues ──────────────────────────── */
export type Venue = {
  id: string;
  name: string;
  sub: string;
  city: string;
  date: string;
  hosting: string;
  mapQuery: string;
};

export const venues: Venue[] = [
  {
    id: "shayrana",
    name: "Shayrana Banquet",
    sub: "Crowne Plaza",
    city: "Bhiwani, Haryana",
    date: "21 June 2026",
    hosting: "God & Tika · Sangeet",
    mapQuery: "Crowne Plaza Bhiwani Haryana",
  },
  {
    id: "rtc-palace",
    name: "RTC Palace",
    sub: "Dhana Road, Mini Bypass",
    city: "Bhiwani, Haryana",
    date: "22 June 2026",
    hosting: "Chaak Bhaat · Gaur Pooja · Wedding · Reception",
    mapQuery: "RTC Palace Dhana Road Mini Bypass Bhiwani",
  },
];

export function mapEmbed(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}
export function mapLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/* ──────────────────────────── RSVP ──────────────────────────── */
export const rsvpEvents = [
  "God & Tika",
  "Sangeet",
  "Chaak Bhaat",
  "Gaur Pooja",
  "Wedding Ceremony",
  "Reception & Dinner",
];

/* ──────────────────────────── Blessings wall seeds ──────────────────────────── */
export type Blessing = { name: string; from: string; message: string };
export const seedBlessings: Blessing[] = [
  {
    name: "Naveen & Manish",
    from: "Bhiwani",
    message:
      "Our Sweety begins a beautiful new chapter. May your home always be full of laughter and light.",
  },
  {
    name: "The Singhal Family",
    from: "Bhiwani",
    message:
      "We welcome Sweety with open arms and grateful hearts. Two families, one joy.",
  },
  {
    name: "Muskan",
    from: "for Didi",
    message: "To the prettiest bride and the kindest soul — be endlessly happy.",
  },
  {
    name: "Aarav & Priya",
    from: "Delhi",
    message: "Wishing you a lifetime of saat-phere promises and Sunday breakfasts.",
  },
];

/* ──────────────────────────── Navigation ──────────────────────────── */
export const navItems = [
  { id: "invitation", label: "Invitation" },
  { id: "couple", label: "The Couple" },
  { id: "celebrations", label: "Celebrations" },
  { id: "blessings", label: "Blessings" },
  { id: "venue", label: "Venue" },
  { id: "rsvp", label: "RSVP" },
];

/* ──────────────────────────── Poetic copy ──────────────────────────── */
export const verses = {
  heroEyebrow: "Together with their families",
  heroSub: "request the honour of your presence at the wedding of",
  invitationVerse:
    "Two rivers, long apart, now meet — and from their meeting, a single, shining course.",
  coupleVerse:
    "Some love stories are written quietly, in shared glances and small kindnesses, until one day they ask the whole world to celebrate.",
  closing: "And so, the celebration begins.",
};
