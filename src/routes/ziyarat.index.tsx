import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Download, MapPin, MessageCircle } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";
import { whatsappLink } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/ziyarat/")({
  head: () => ({
    meta: [
      { title: "Ziyarat Tour Packages | Al-Quds, Jordan & Iraq | AL KABEER" },
      {
        name: "description",
        content:
          "Guided Ziyarat tours to Al-Quds (Jerusalem), Jordan, and Iraq (Baghdad, Karbala, Najaf) with accommodation, A/C coaches, and buffet meals.",
      },
      { property: "og:title", content: "Ziyarat Tour Packages | AL KABEER" },
      {
        property: "og:description",
        content: "Complete Ziyarat arrangements in Al-Quds, Jordan, and Iraq.",
      },
      { property: "og:url", content: canonicalUrl("/ziyarat") },
      { property: "og:image", content: IMG.madinah },
      { name: "twitter:image", content: IMG.madinah },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/ziyarat") }],
  }),
  component: ZiyaratIndex,
});

type ZiyaratRegion = "al-quds" | "jordan" | "iraq";

const ZIYARAT_DATA: Record<
  ZiyaratRegion,
  {
    title: string;
    subtitle: string;
    stay: string;
    price: string;
    image: string;
    sections: { heading: string; items: string[] }[];
  }
> = {
  "al-quds": {
    title: "Ziyarat in Al-Quds (Jerusalem)",
    subtitle: "Masjid Al-Aqsa Complex, Hebron (Al-Khalil), and Jericho Old City.",
    stay: "3 Nights Stay",
    price: "₹80,000",
    image: "/images/categories/ziyarat.jpg",
    sections: [
      {
        heading: "Masjid Al Aqsa Complex",
        items: [
          "Masjid Al Qibli (Black Dome)",
          "Dome of the Rock / Masjid e Sakhra",
          "Masjid Al Qadeem (Old)",
          "Masjid Al Buraaq & Masjid Al Marwan",
          "Station of Me'raj (The Rock) & Mehrab e Sakhra",
          "Al-Quds Panoramic View & Bab al Rehma Qabarastan",
          "Mount of Olives (Jabal-e-Zaitoon) & 4 Fiqh Madaris",
          "Masjid e Umar Farooq (R.A) & Nabi Sayyedina Dawood (A.S)",
          "Makhdooma Hazrat Rabia Basri (R.A)",
          "Maqam Hazrat Salman Farsi (R.A)",
          "Moulana Muhammad Ali Johar (R.H)",
        ],
      },
      {
        heading: "Hebron – Halhul (Al-Khalil)",
        items: [
          "Nabi Sayyedina Ibrahim (A.S)",
          "Nabi Sayyedina Ishaq (A.S)",
          "Nabi Sayyedina Yusuf (A.S)",
          "Nabi Sayyedina Yaqoob (A.S)",
          "Hazrat Bibi Sara (R.A)",
          "Hazrat Bibi Rafaqa (R.A) & Hazrat Bibi Layqa (R.A)",
          "Maqam Nabi Sayyedina Yunus (A.S)",
        ],
      },
      {
        heading: "Jericho – Old City (Ariha)",
        items: [
          "Nabi Sayyedina Moosa (A.S)",
          "Mount of Temptation",
          "The Oldest & Lowest City in the World",
        ],
      },
    ],
  },
  jordan: {
    title: "Jordan Ziyarat",
    subtitle: "Sacred Mazaars, Sahaba shrines, and historic Islamic sites across Jordan.",
    stay: "3 Nights Stay",
    price: "₹80,000",
    image: "/images/categories/jordan-ziyarat.jpg",
    sections: [
      {
        heading: "Mazaar Sharif",
        items: [
          "Nabi Sayyedina Shuaib (A.S) & Nabi Sayyedina Yusha bin Noon (A.S)",
          "Sahabi Hazrat Abu Ubaidah bin Al Jarrah (R.A)",
          "Sahabi Hazrat Jafar bin Abi Talib (R.A)",
          "Sahabi Hazrat Zaid bin Haritha (R.A)",
          "Sahabi Hazrat Abdullah bin Rawaha (R.A)",
          "Sahabi Hazrat Dirar bin Azwar (R.A) & Amir bin Abi Waqqas (R.A)",
          "Sahabi Hazrat Muadh bin Jabal (R.A) & Sharahbil ibn Hasnah (R.A)",
          "Mazar Nabi Sayyedina Uzair (A.S) & Nabi Sayyedina Nooh (A.S)",
        ],
      },
      {
        heading: "Islamic Spots",
        items: [
          "Ashab e Kahf (Cave of the Seven Sleepers)",
          "Blessed Sahabi Tree (Shajar-e-Mubarakah)",
          "Jung e Mu'ta Maidan (Battlefield)",
        ],
      },
      {
        heading: "Maqam & Ibrat",
        items: [
          "Nabi Sayyedina Ayyub (A.S) & Nabi Sayyedina Khizr (A.S)",
          "Sahabi Abdul Rehman bin Auf (R.A) & Hazrat Bilal Habshi (R.A)",
          "Dead Sea (Bahr-al-Mayyit) & Cave of Loot",
        ],
      },
    ],
  },
  iraq: {
    title: "Iraq Ziyarat",
    subtitle: "Baghdad Sharif, Kazmain, Samarra, Karbala Sharif, Kufa, Najaf & Hilla.",
    stay: "Full Guided Tour",
    price: "₹1,25,000",
    image: "/images/categories/iraq-ziyarat.jpg",
    sections: [
      {
        heading: "Baghdad Sharif",
        items: [
          "Hazrat Sheikh Abdul Qadir Jeelani (R.A)",
          "Hazrat Abdul Razak (R.A) & Sheikh Abu Saleh Jeelani (R.A)",
          "Hazrat Imaam e Azam Abu Hanifa (R.A) & Imaam Gazali (R.A)",
          "Hazrat Sheikh Junaid e Baghdadi (R.A) & Siri Al Sakhty (R.A)",
          "Hazrat Jabir bin Abdullah Ansari (R.A) & Salman Farsi (R.A)",
          "Hazrat Joshua Noon Nabi Allah (A.S) & Behlul Dana (R.A)",
        ],
      },
      {
        heading: "Kazmain Sharif, Samarra & Balad",
        items: [
          "Hazrat Imaam Moosa Kazim (R.A) & Imaam Mohammed Taki (R.A)",
          "Imaam Hasan Askari (R.A) & Imaam Ali Naqi (R.A)",
          "Nargis Khatoon & Hakima Khatoon",
          "Sayedulla Lakab Asadullah (Balad)",
        ],
      },
      {
        heading: "Karbala Sharif, Kufa, Najaf & Hilla",
        items: [
          "Shahid e Aazam Imaam e Hussain (R.A), Ali Akbar (R.A) & Ali Asgar (R.A)",
          "Hazrat e Abbas (R.A), Tilla Zainabiya & Nahar e Furaad",
          "Masjid e Kufa, Hazrat Muslim bin Aqil (R.A) & Haani Hurva (R.A)",
          "Hazrat Ali Karamallahu Wajh (R.A) & Waadi-e-Salaam (Najaf)",
          "Hazrat Ayyub (A.S) & Bibi Rahima (Hilla)",
        ],
      },
    ],
  },
};

const PACKAGE_INCLUDES = [
  "Accommodation in Standard Hotels",
  "Transportation in A/C Coaches",
  "Separate Family Rooms",
  "Daily Buffet Meals",
  "Complete Guided Ziyarat & Experienced Leaders",
];

function ZiyaratIndex() {
  const [region, setRegion] = useState<"all" | ZiyaratRegion>(() => {
    if (typeof window === "undefined") return "all";
    const r = new URLSearchParams(window.location.search).get("region");
    return r === "al-quds" || r === "jordan" || r === "iraq" ? r : "all";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (region === "all") params.delete("region");
    else params.set("region", region);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [region]);
  const visibleRegions: ZiyaratRegion[] =
    region === "all" ? ["al-quds", "jordan", "iraq"] : [region];

  return (
    <>
      <PageBanner
        title="Ziyarat Packages"
        subtitle="Guided Ziyarat journeys to Al-Quds (Jerusalem), Jordan, and Iraq."
        image={IMG.madinah}
        crumb="Ziyarat"
      />

      <Section>
        <SectionHeading
          eyebrow="Sacred Ziyarat"
          title="Explore Our Ziyarat Destinations"
          intro="Select a destination below to view the complete list of shrines, mosques, and historic Islamic sites covered in our tours."
        />

        {/* Region Tabs */}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {[
            { key: "all" as const, label: "All Ziyarat Packages" },
            { key: "al-quds" as const, label: "Al-Quds (Jerusalem)" },
            { key: "jordan" as const, label: "Jordan Ziyarat" },
            { key: "iraq" as const, label: "Iraq Ziyarat" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setRegion(tab.key)}
              className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                region === tab.key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Download Ziyarat Packages PDF */}
        <div className="mt-5 flex justify-center">
          <a
            href="/all-ziyarat-packages-2027.pdf"
            download="ALL ZIYARAT PACKAGES 2027.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Download Ziyarat Packages 2027 (PDF)
          </a>
        </div>

        {/* Active Region(s) */}
        <div className="mt-10 space-y-12">
          {visibleRegions.map((regKey) => {
            const active = ZIYARAT_DATA[regKey];
            return (
              <div key={regKey}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                  <div className="grid md:grid-cols-3">
                    <div className="h-56 md:h-64 overflow-hidden">
                      <img
                        src={active.image}
                        alt={active.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6 md:col-span-2 md:p-8">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground">
                        <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                        {active.stay}
                      </span>
                      <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                        {active.title}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground">{active.subtitle}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <div className="rounded-xl border border-gold/40 bg-gold/15 px-4 py-2">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Package Price
                          </p>
                          <p className="font-heading text-xl font-extrabold text-primary">
                            {active.price}
                          </p>
                        </div>
                        <a
                          href={whatsappLink(
                            `Assalamu alaikum, I would like to enquire about ${active.title} (${active.price}) packages.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md"
                        >
                          <MessageCircle className="size-4 text-gold" aria-hidden="true" />
                          Enquire on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {active.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                    >
                      <h3 className="font-heading text-base font-bold text-primary border-b border-border pb-3">
                        {sec.heading}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {sec.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle2
                              className="mt-0.5 size-4 shrink-0 text-gold"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Download Ziyarat Packages PDF */}
        <div className="mt-5 flex justify-center">
          <a
            href="/all-ziyarat-packages-2027.pdf"
            download="ALL ZIYARAT PACKAGES 2027.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Download Ziyarat Packages 2027 (PDF)
          </a>
        </div>

        {/* Package Includes */}
        <div className="mt-10 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-heading text-lg font-bold text-foreground">Package Includes</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PACKAGE_INCLUDES.map((inc) => (
              <div key={inc} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{inc}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Note: Ziyarat visits are subject to travel schedule and local permissions.
          </p>
        </div>
      </Section>
    </>
  );
}
