export type CityKey = "mumbai" | "kolkata" | "gujarat";

export type Branch = {
  key: CityKey;
  city: string;
  label: string;
  addressLines: string[];
  phones: string[];
  whatsapp: string;
  email: string;
  hours: string;
  mapUrl: string;
};

export const SITE = {
  name: "AL KABEER Tours & Travels",
  shortName: "AL KABEER",
  url: "https://alkabeertours.com",
  tagline: "For Quality Touring Since 1994",
  description:
    "Authorized by the Ministry of Minority Affairs (Govt. of India) & Saudi Ministry of Hajj & Umrah — guiding sacred journeys from Mumbai, Kolkata & Gujarat since 1994.",
  email: "alkabeertours0786@gmail.com",
  whatsapp: "919769816712",
  primaryPhone: "+91 97698 16712",
  secondaryPhone: "+91 95943 05786",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://www.instagram.com/alkabeertoursandtravels/",
    youtube: "https://www.youtube.com/@alkabeertoursandtravels",
  },
} as const;

export const BRANCHES: Branch[] = [
  {
    key: "mumbai",
    city: "Mumbai",
    label: "Mumbai (Head Office)",
    addressLines: [
      "Shop no.1, S.M. Paradise, Plot No. 46",
      "Sector-11, Taloja Phase 1, Navi Mumbai",
      "Maharashtra 410208, India",
    ],
    phones: ["+91 97698 16712", "+91 95943 05786", "+91 95943 51786"],
    whatsapp: "919769816712",
    email: "alkabeertours0786@gmail.com",
    hours: "Mon – Sat, 10:00 AM – 8:00 PM",
    mapUrl: "https://maps.google.com/?q=Chand+Shah+Wali+Dargah+Saki+Vihar+Road+Powai+Mumbai+400087",
  },
  {
    key: "kolkata",
    city: "Kolkata",
    label: "Kolkata Branch",
    addressLines: [
      "24, Dr. Biresh Guha Street",
      "Near Crescent Residency, Park Circus",
      "Kolkata, West Bengal 700017",
    ],
    phones: ["+91 95943 05786", "+91 95943 51786"],
    whatsapp: "919594305786",
    email: "alkabeertours0786@gmail.com",
    hours: "Mon – Sat, 10:30 AM – 8:00 PM",
    mapUrl: "https://maps.google.com/?q=24+Dr+Biresh+Guha+Street+Park+Circus+Kolkata+700017",
  },
  {
    key: "gujarat",
    city: "Gujarat",
    label: "Gujarat Branch (Ankleshwar, Bharuch)",
    addressLines: [
      "Kharod Plaza, Near Masjid Bilal",
      "Kharod, Taluka Ankleshwar, Dist. Bharuch",
      "Gujarat 394115",
    ],
    phones: ["+91 98765 43212", "+91 79 2550 1234"],
    whatsapp: "919876543212",
    email: "alkabeertours0786@gmail.com",
    hours: "Mon – Sat, 10:00 AM – 7:30 PM",
    mapUrl: "https://maps.google.com/?q=Kharod+Ankleshwar+Bharuch+Gujarat+394115",
  },
  {
    key: "kolkata",
    city: "Kolkata (Matiabruz)",
    label: "Kolkata Branch (Matiabruz)",
    addressLines: [
      "Z - 3/40/10, Dr. Abdul Khabir Road, Sofi Kath Gola",
      "Near Jahangir Dress Masjid, 12 No. Bus Stand",
      "Matiabruz, Kolkata, West Bengal 700044",
    ],
    phones: ["+91 95943 05786", "+91 95940 05786", "+91 95943 51786"],
    whatsapp: "919594305786",
    email: "alkabeertours0786@gmail.com",
    hours: "Mon – Sat, 10:30 AM – 8:00 PM",
    mapUrl: "https://maps.google.com/?q=Matiabruz+Kolkata+700044",
  },
];

export const CITY_KEYS: CityKey[] = ["mumbai", "kolkata", "gujarat"];

export const CITY_LABELS: Record<CityKey, string> = {
  mumbai: "Mumbai",
  kolkata: "Kolkata",
  gujarat: "Gujarat",
};

export const PACKAGE_CITY_TABS: { key: CityKey; label: string }[] = [
  { key: "mumbai", label: "Mumbai / Gujarat" },
  { key: "kolkata", label: "Kolkata" },
];

export function getPackageCityLabel(city: CityKey): string {
  return city === "mumbai" || city === "gujarat" ? "Mumbai / Gujarat" : CITY_LABELS[city];
}

export function getPackageBranchLabel(city: CityKey): string {
  return city === "mumbai" || city === "gujarat"
    ? "Mumbai (Head Office) & Gujarat Branch (Ankleshwar, Bharuch)"
    : getBranch(city).label;
}

export function getBranch(city: CityKey): Branch {
  return BRANCHES.find((b) => b.key === city) ?? BRANCHES[0]!;
}

export function isCityKey(value: string): value is CityKey {
  return (CITY_KEYS as string[]).includes(value);
}

export function whatsappLink(message: string, number: string = SITE.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatINR(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}
