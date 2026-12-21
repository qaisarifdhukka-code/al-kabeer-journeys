export type HotelCity = "makkah" | "madinah";

export interface Hotel {
  id: string;
  name: string;
  city: HotelCity;
  cityLabel: string;
  distance: string;
  description: string;
  images: string[];
}

export const HAJJ_2027_HOTELS: Hotel[] = [
  {
    id: "makkah-clock-tower-marwa-rotana",
    name: "Makkah Hotel Clock Tower Marwa Rotana",
    city: "makkah",
    cityLabel: "Makkah",
    distance: "Clock Tower Complex (Abraj Al Bait)",
    description:
      "5-star luxury accommodation in the iconic Abraj Al Bait Clock Tower complex with direct access to Masjid al-Haram.",
    images: [
      "/images/makkah-clock-tower-marwa-rotana/271752293.jpg.jpeg",
      "/images/makkah-clock-tower-marwa-rotana/271861882.jpg.jpeg",
      "/images/makkah-clock-tower-marwa-rotana/271893243.jpg.jpeg",
      "/images/makkah-clock-tower-marwa-rotana/271931663.jpg.jpeg",
      "/images/makkah-clock-tower-marwa-rotana/863445545.jpg.jpeg",
    ],
  },
  {
    id: "makkah-makarim-ajyad",
    name: "Makkah Hotel Makarim Ajyad Makkah",
    city: "makkah",
    cityLabel: "Makkah",
    distance: "Ajyad Street, Near Masjid al-Haram",
    description:
      "Well-appointed 5-star hotel on Ajyad Street offering comfortable rooms and convenient walking access to the Haram.",
    images: [
      "/images/makkah-makarim-ajyad/MAKARIM AJYAD 1.jpg.jpeg",
      "/images/makkah-makarim-ajyad/RECEPTION.jpg.jpeg",
      "/images/makkah-makarim-ajyad/331353685.jpg.jpeg",
      "/images/makkah-makarim-ajyad/331354403.jpg.jpeg",
      "/images/makkah-makarim-ajyad/904187730.jpg.jpeg",
      "/images/makkah-makarim-ajyad/904188170.jpg.jpeg",
    ],
  },
  {
    id: "aziziya-nice-furnished-building",
    name: "Aziziya Nice Furnished Building",
    city: "makkah",
    cityLabel: "Makkah",
    distance: "Aziziya, Makkah",
    description:
      "Clean, spacious furnished accommodation in Aziziya with a welcoming lobby, dining hall, and convenient transport access during Hajj.",
    images: [
      "/images/aziziya-nice-furnished-building/1.jpg",
      "/images/aziziya-nice-furnished-building/2.jpg",
      "/images/aziziya-nice-furnished-building/3.jpg",
      "/images/aziziya-nice-furnished-building/4.jpg",
      "/images/aziziya-nice-furnished-building/5.jpg",
      "/images/aziziya-nice-furnished-building/6.jpg",
      "/images/aziziya-nice-furnished-building/7.jpg",
    ],
  },
  {
    id: "madinah-dallah-taiba",
    name: "Madina Hotel Dallah Taiba",
    city: "madinah",
    cityLabel: "Madinah",
    distance: "Central Area, Near Masjid an-Nabawi",
    description:
      "Prime hotel in Madinah's central area, just steps away from Masjid an-Nabawi with spacious rooms and dining.",
    images: [
      "/images/madinah-dallah-taiba/DALLAAH TAIBA.webp",
      "/images/madinah-dallah-taiba/118309669.jpg.jpeg",
      "/images/madinah-dallah-taiba/118309729.jpg.jpeg",
      "/images/madinah-dallah-taiba/318194380.jpg.jpeg",
      "/images/madinah-dallah-taiba/800bbdbd3df5912c21eb1edbc7c9373f5b10bb2d.jpg.jpeg",
      "/images/madinah-dallah-taiba/9930f5200522509544da755cec0e80d7cd77b96b.jpg.jpeg",
      "/images/madinah-dallah-taiba/9d64da39efc084c89820fd2c33adf4fa45c7d019.jpg.jpeg",
      "/images/madinah-dallah-taiba/bf324a37b4f72963426bcb5c2fa5d78c31fe29dc.jpg.jpeg",
    ],
  },
  {
    id: "madinah-new-madina",
    name: "Madina Hotel New Madina",
    city: "madinah",
    cityLabel: "Madinah",
    distance: "Near Masjid an-Nabawi",
    description:
      "Comfortable pilgrim accommodation in Madinah with easy access to Masjid an-Nabawi and local amenities.",
    images: [
      "/images/madinah-new-madina/13301603.jpg.jpeg",
      "/images/madinah-new-madina/275711940.jpg.jpeg",
      "/images/madinah-new-madina/439222713.jpg.jpeg",
      "/images/madinah-new-madina/46745487.jpg.jpeg",
      "/images/madinah-new-madina/4918086.jpg.jpeg",
      "/images/madinah-new-madina/4918504.jpg.jpeg",
    ],
  },
];
