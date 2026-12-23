export interface SocialItem {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

export const SOCIAL_PROFILES = {
  instagram: {
    label: "INSTAGRAM",
    handle: "@alkabeertoursandtravels",
    ctaLabel: "Follow on Instagram",
    url: "https://www.instagram.com/alkabeertoursandtravels/",
    items: [
      {
        id: "ig-1",
        title: "Hajj & Umrah Diaries — Reel 1",
        url: "https://www.instagram.com/reel/DYIRGRZPGKa/?cnvx=MWkwcG41djJ2NnVuMw==",
        thumbnail: "/images/memories/memory-1.jpeg",
      },
      {
        id: "ig-2",
        title: "Hajj & Umrah Diaries — Reel 2",
        url: "https://www.instagram.com/reel/DZH_FlLvF-b/?knvt=NGNiNTR6dXM2emFp",
        thumbnail: "/images/memories/memory-2.jpeg",
      },
      {
        id: "ig-3",
        title: "Hajj & Umrah Diaries — Reel 3",
        url: "https://www.instagram.com/reel/DgYIHwGBJyQ/?lqvp=dnVidHlkMXV4MXpv",
        thumbnail: "/images/memories/memory-3.jpeg",
      },
      {
        id: "ig-4",
        title: "Hajj & Umrah Diaries — Reel 4",
        url: "https://www.instagram.com/reel/DXwXUutvDW7/?knvt=cjNiem1mN3Zqanlz",
        thumbnail: "/images/memories/memory-4.jpeg",
      },
      {
        id: "ig-5",
        title: "More Reels on Instagram",
        url: "https://www.instagram.com/alkabeertoursandtravels/",
        thumbnail: "/images/memories/memory-5.jpeg",
      },
    ] satisfies SocialItem[],
  },
  youtube: {
    label: "YOUTUBE",
    handle: "@alkabeertoursandtravels",
    ctaLabel: "Subscribe on YouTube",
    url: "https://www.youtube.com/@alkabeertoursandtravels",
    items: [
      {
        id: "yt-1",
        title: "AL-KABEER Hajj Journey",
        url: "https://www.youtube.com/@alkabeertoursandtravels",
        thumbnail: "/images/memories/memory-6.jpeg",
      },
      {
        id: "yt-2",
        title: "AL-KABEER Umrah Group",
        url: "https://www.youtube.com/@alkabeertoursandtravels",
        thumbnail: "/images/memories/memory-7.jpeg",
      },
      {
        id: "yt-3",
        title: "Makkah & Madinah Ziyarat",
        url: "https://www.youtube.com/@alkabeertoursandtravels",
        thumbnail: "/images/memories/memory-8.jpeg",
      },
      {
        id: "yt-4",
        title: "Pilgrim Testimonials",
        url: "https://www.youtube.com/@alkabeertoursandtravels",
        thumbnail: "/images/memories/memory-9.jpeg",
      },
      {
        id: "yt-5",
        title: "Watch More on YouTube",
        url: "https://www.youtube.com/@alkabeertoursandtravels",
        thumbnail: "/images/memories/memory-10.jpeg",
      },
    ] satisfies SocialItem[],
  },
} as const;
