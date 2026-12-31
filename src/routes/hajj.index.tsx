import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { CityTabs } from "@/components/CityTabs";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { HajjGallerySection } from "@/components/HajjGallerySection";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/hajj/")({
  head: () => ({
    meta: [
      { title: "Hajj Packages 2027 from India | Private Hajj | AL KABEER" },
      {
        name: "description",
        content:
          "Book Govt-approved Private Hajj 2027 packages from Mumbai, Kolkata & Gujarat. Golden, Silver & Budget options from ₹6,50,000 with flights, hotels & meals.",
      },
      { property: "og:title", content: "Hajj Packages 2027 from India | Private Hajj | AL KABEER" },
      {
        property: "og:description",
        content:
          "Govt-approved Private Hajj 2027 packages with hotels near the Haram, air-cooled Mina tents, guided Ziyarat and experienced group leaders.",
      },
      { property: "og:url", content: canonicalUrl("/hajj") },
      { property: "og:image", content: IMG.hajj2 },
      { name: "twitter:image", content: IMG.hajj2 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/hajj") }],
  }),
  component: HajjIndex,
});

function HajjIndex() {
  const [city, setCity] = React.useState<"all" | CityKey>(() => {
    if (typeof window === "undefined") return "all";
    const c = new URLSearchParams(window.location.search).get("city");
    return c === "mumbai" || c === "gujarat" || c === "kolkata" ? c : "all";
  });

  const branchLabel =
    city === "all" ? "Mumbai, Gujarat & Kolkata branches" : getPackageBranchLabel(city);
  const packages = React.useMemo(() => {
    if (city !== "all") return getPackages("hajj", city);
    const m = getPackages("hajj", "mumbai");
    const g = getPackages("hajj", "gujarat");
    const k = getPackages("hajj", "kolkata");
    const maxLen = Math.max(m.length, g.length, k.length);
    const mixed = [];
    for (let i = 0; i < maxLen; i++) {
      if (m[i]) mixed.push(m[i]!);
      if (g[i]) mixed.push(g[i]!);
      if (k[i]) mixed.push(k[i]!);
    }
    return mixed;
  }, [city]);
  const label = city === "all" ? "All Cities" : getPackageCityLabel(city);

  const categories = ["All", "VVIP", "Golden", "Silver", "Budget"] as const;
  const [activeCategory, setActiveCategory] = React.useState<(typeof categories)[number]>(() => {
    if (typeof window === "undefined") return "All";
    const cat = new URLSearchParams(window.location.search).get("category");
    return categories.includes(cat as (typeof categories)[number])
      ? (cat as (typeof categories)[number])
      : "All";
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (city === "all") params.delete("city");
    else params.set("city", city);
    if (activeCategory === "All") params.delete("category");
    else params.set("category", activeCategory);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [city, activeCategory]);

  const availableCategories = categories.filter(
    (cat) => cat === "All" || packages.some((p) => p.category === cat)
  );

  React.useEffect(() => {
    if (availableCategories.length > 0 && !availableCategories.includes(activeCategory)) {
      setActiveCategory(availableCategories[0]!);
    }
  }, [city, activeCategory, availableCategories]);

  const currentCategory = availableCategories.includes(activeCategory)
    ? activeCategory
    : availableCategories[0];
  const filteredPackages =
    currentCategory === "All" ? packages : packages.filter((p) => p.category === currentCategory);

  return (
    <>
      <PageBanner
        title={`Hajj Packages`}
        subtitle={`Departures arranged by our ${branchLabel} for Hajj 2027.`}
        image={IMG.hajj1}
        crumb={`Hajj`}
      />

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            {`Hajj 2027 packages for ${label} pilgrims`}
          </h2>
          <p className="mt-2 font-heading text-sm font-bold uppercase tracking-[0.22em] text-primary sm:text-base">
            {`${label} departures`}
          </p>
          <div className="mx-auto mt-4 h-0.5 w-14 bg-gradient-to-r from-primary to-gold" />
          <p className="mt-4 text-base font-bold leading-relaxed text-primary/90 sm:text-lg">
            Select your city and category below to view our packages. Rates are per person and include airfare, visa, hotels, transport and meals as specified.
          </p>
        </div>
        
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {[
            { key: "all" as const, label: "All Cities" },
            { key: "mumbai" as const, label: "Mumbai" },
            { key: "gujarat" as const, label: "Gujarat" },
            { key: "kolkata" as const, label: "Kolkata" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCity(tab.key)}
              className={`rounded-full px-6 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                city === tab.key
                  ? "border-2 border-gold bg-white text-foreground shadow-sm"
                  : "border border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Download All 4 Hajj Packages PDF */}
        <div className="mt-5 flex justify-center">
          <a
            href="/all-4-hajj-packages-2027.pdf"
            download="ALL 4 HAJJ PACKAGES 2027.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Download Hajj 2027 Packages (PDF)
          </a>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                currentCategory === cat
                  ? "bg-gold text-foreground shadow-md"
                  : "bg-background shadow-sm text-muted-foreground hover:bg-gold/10 hover:text-foreground"
              }`}
            >
              {cat === "All" ? "All Packages" : `${cat} Package`}
            </button>
          ))}
        </div>

        <FadeIn key={`${city}-${currentCategory}`}>
          <div className="mt-10 px-4 sm:px-10 relative">
            {filteredPackages.length > 0 ? (
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-4">
                  {filteredPackages.map((p) => (
                    <CarouselItem
                      key={p.id}
                      className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                    >
                      <PackageCard pkg={p} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-2 sm:-left-8" />
                <CarouselNext className="-right-2 sm:-right-8" />
              </Carousel>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                Packages for this category will be updated soon.
              </div>
            )}
          </div>
        </FadeIn>
      </Section>

      <HajjGallerySection />
    </>
  );
}
