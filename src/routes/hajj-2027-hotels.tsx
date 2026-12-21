import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Camera, MapPin, MessageCircle } from "lucide-react";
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
  const currentImage = hotel.images[activeIndex] ?? hotel.images[0] ?? "";

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      {/* Main Photo Viewer */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={currentImage}
          alt={`${hotel.name} — photo ${activeIndex + 1}`}
          className="h-full w-full object-cover transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow">
          <MapPin className="size-3.5 text-gold" aria-hidden="true" />
          {hotel.cityLabel}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
          <Camera className="size-3.5" aria-hidden="true" />
          {activeIndex + 1} / {hotel.images.length}
        </div>
      </div>

      {/* Clickable Thumbnail Gallery */}
      <div className="flex gap-2 overflow-x-auto border-b border-border bg-muted/40 p-3">
        {hotel.images.map((img, idx) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${hotel.name} photo ${idx + 1}`}
            className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
              idx === activeIndex
                ? "border-gold ring-2 ring-gold/40"
                : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <img
              src={img}
              alt={`${hotel.name} thumbnail ${idx + 1}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Hotel Details & WhatsApp CTA */}
      <div className="p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">{hotel.name}</h2>
        <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-primary">
          <Building2 className="size-4 shrink-0 text-gold" aria-hidden="true" />
          {hotel.distance}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{hotel.description}</p>

        <div className="mt-5">
          <a
            href={whatsappLink(
              `Assalamu alaikum, I would like to enquire about ${hotel.name} (${hotel.cityLabel}) for Hajj 2027.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md"
          >
            <MessageCircle className="size-4 text-gold" aria-hidden="true" />
            Enquire Now
          </a>
        </div>
      </div>
    </article>
  );
}

function Hajj2027HotelsPage() {
  const [filter, setFilter] = useState<FilterTab>("all");

  const filteredHotels =
    filter === "all"
      ? HAJJ_2027_HOTELS
      : HAJJ_2027_HOTELS.filter((hotel) => hotel.city === filter);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: "All Hotels" },
    { key: "makkah", label: "Makkah Hotels" },
    { key: "madinah", label: "Madinah Hotels" },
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
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {filteredHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </main>
  );
}
