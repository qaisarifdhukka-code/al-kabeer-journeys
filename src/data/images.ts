/**
 * Imagery hotlinked from the supplied screen designs.
 */
const CDN = "https://lh3.googleusercontent.com/aida-public/";

export const IMG = {
  hero: "/images/Hero/1.png",
  hajj1: "/images/Hajj/1.png",
  hajj2: "/images/Hajj/2.png",
  hajj3: "/images/Hajj/3.png",
  umrah1: "/images/Umrah/1.png",
  umrah2: "/images/Umrah/2.png",
  umrah3: "/images/Hajj/4.png",
  banner: "/images/Hero/2.png",
  madinah: "/images/Hero/3.png",
} as const;

export const PACKAGE_IMAGES = [IMG.hajj1, IMG.hajj2, IMG.hajj3, IMG.umrah1, IMG.umrah2, IMG.umrah3];

export const GALLERY_IMAGES = [
  { src: IMG.hajj2, alt: "Pilgrims performing Tawaf around the Kaaba in Masjid al-Haram" },
  { src: IMG.madinah, alt: "Masjid an-Nabawi in Madinah at dusk" },
  { src: IMG.umrah1, alt: "AL-KABEER group gathered outside the Haram" },
  { src: IMG.hajj1, alt: "Pilgrims in Ihram walking towards the mosque" },
  { src: IMG.umrah2, alt: "Interior of the Haram during prayer" },
  { src: IMG.hajj3, alt: "Pilgrim tents at Mina during Hajj" },
  { src: IMG.umrah3, alt: "Ziyarat visit to a historic site in Madinah" },
  { src: IMG.hero, alt: "Night view of the Haram courtyard" },
  { src: "/images/memories/memory-1.jpeg", alt: "AL-KABEER pilgrims journey memory 1" },
  { src: "/images/memories/memory-2.jpeg", alt: "AL-KABEER pilgrims journey memory 2" },
  { src: "/images/memories/memory-3.jpeg", alt: "AL-KABEER pilgrims journey memory 3" },
  { src: "/images/memories/memory-4.jpeg", alt: "AL-KABEER pilgrims journey memory 4" },
  { src: "/images/memories/memory-5.jpeg", alt: "AL-KABEER pilgrims journey memory 5" },
  { src: "/images/memories/memory-6.jpeg", alt: "AL-KABEER pilgrims journey memory 6" },
  { src: "/images/memories/memory-7.jpeg", alt: "AL-KABEER pilgrims journey memory 7" },
  { src: "/images/memories/memory-8.jpeg", alt: "AL-KABEER pilgrims journey memory 8" },
  { src: "/images/memories/memory-9.jpeg", alt: "AL-KABEER pilgrims journey memory 9" },
  { src: "/images/memories/memory-10.jpeg", alt: "AL-KABEER pilgrims journey memory 10" },
  { src: "/images/memories/memory-11.jpeg", alt: "AL-KABEER pilgrims journey memory 11" },
  { src: "/images/memories/memory-12.jpeg", alt: "AL-KABEER pilgrims journey memory 12" },
  { src: "/images/memories/memory-13.jpeg", alt: "AL-KABEER pilgrims journey memory 13" },
];

export const GALLERY_VIDEOS = [
  { src: "/images/memories/20260504_101207.mp4", title: "Pilgrims Journey Video 1" },
  { src: "/images/memories/20260509_113527.mp4", title: "Pilgrims Journey Video 2" },
  { src: "/images/memories/20260509_113748.mp4", title: "Pilgrims Journey Video 3" },
  { src: "/images/memories/20260509_170841.mp4", title: "Pilgrims Journey Video 4" },
  { src: "/images/memories/20260509_171031.mp4", title: "Pilgrims Journey Video 5" },
  { src: "/images/memories/VID-20260524-WA0017.mp4", title: "Pilgrims Journey Video 6" },
  { src: "/images/memories/VID-20260524-WA0018.mp4", title: "Pilgrims Journey Video 7" },
  { src: "/images/memories/VID-20260623-WA0012.mp4", title: "Pilgrims Journey Video 8" },
  { src: "/images/memories/VID-20260623-WA0013.mp4", title: "Pilgrims Journey Video 9" },
  { src: "/images/memories/VID-20260623-WA0015.mp4", title: "Pilgrims Journey Video 10" },
];
