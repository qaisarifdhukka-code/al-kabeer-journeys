import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, Camera, MapPin } from "lucide-react";
import { HAJJ_2027_HOTELS, type Hotel, type HotelCity } from "@/data/hotels";
import { SITE, whatsappLink } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/hajj-2027-hotels")({
  head: () => ({
    meta: [
      { title: `Hajj 2027 Hotels — ${SITE.name}` },
      {
        name: "description",
        content:
          "Explore our Hajj 2027 hotels in Makkah and Madinah, including Clock Tower Marwa Rotana, Makarim Ajyad, Dallah Taiba, and New Madina.",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/hajj-2027-hotels") }],
  }),
  component: Hajj2027HotelsPage,
});

type FilterTab = "all" | HotelCity;

function HotelCard({ hotel }: { hotel: Hotel }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mainImage = hotel.images[activeIndex] ?? hotel.images[0] ?? "";
  const secondImage = hotel.images[(activeIndex + 1) % hotel.images.length] ?? mainImage;
  const thirdImage = hotel.images[(activeIndex + 2) % hotel.images.length] ?? mainImage;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* 3-Photo Collage */}
      <div className="relative grid h-64 grid-cols-2 grid-rows-2 gap-1.5 p-2 bg-muted/30">
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % hotel.images.length)}
          title="Click to view next photo"
          className="relative col-span-1 row-span-2 overflow-hidden rounded-xl"
        >
          <img
            src={mainImage}
            alt={`${hotel.name} — main view`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        </button>
        <button
          type="button"
          onClick={() => setActiveIndex((activeIndex + 1) % hotel.images.length)}
          className="relative overflow-hidden rounded-xl"
        >
          <img
            src={secondImage}
            alt={`${hotel.name} — view 2`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        </button>
        <button
          type="button"
          onClick={() => setActiveIndex((activeIndex + 2) % hotel.images.length)}
          className="relative overflow-hidden rounded-xl"
        >
          <img
            src={thirdImage}
            alt={`${hotel.name} — view 3`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
          {hotel.images.length > 3 && (
            <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Camera className="size-3" aria-hidden="true" />
              {hotel.images.length}
            </span>
          )}
        </button>
      </div>

      {/* Hotel Details & Enquire CTA */}
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.15em] text-gold">
          <MapPin className="size-3.5" aria-hidden="true" />
          {hotel.cityLabel}
        </p>
        <h2 className="mt-1.5 font-heading text-lg font-bold text-foreground line-clamp-2">
          {hotel.name}
        </h2>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Building2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          {hotel.distance}
        </p>

        <div className="mt-auto pt-4">
          <a
            href={whatsappLink(
              `Assalamu alaikum, I would like to enquire about ${hotel.name} (${hotel.cityLabel}) for Hajj 2027.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Enquire
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Hajj2027HotelsPage() {
  const [filter, setFilter] = useState<FilterTab>(() => {
    if (typeof window === "undefined") return "all";
    const f = new URLSearchParams(window.location.search).get("city");
    return f === "makkah" || f === "madinah" || f === "aziziya" ? f : "all";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (filter === "all") params.delete("city");
    else params.set("city", filter);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [filter]);

  const filteredHotels =
    filter === "all"
      ? HAJJ_2027_HOTELS
      : HAJJ_2027_HOTELS.filter((hotel) => hotel.city === filter);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "All Hotels" },
    { key: "makkah", label: "Makkah Hotels" },
    { key: "madinah", label: "Madinah Hotels" },
    { key: "aziziya", label: "Aziziya Hotels" },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      {/* Page Header */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          Hajj 2027 Accommodation
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Hajj 2027 Hotels
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Carefully selected hotels in Makkah and Madinah offering comfort and proximity to the
          Two Holy Mosques.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all ${
              filter === tab.key
                ? "bg-primary text-primary-foreground shadow-md"
                : "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Hotels Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </main>
  );
}
