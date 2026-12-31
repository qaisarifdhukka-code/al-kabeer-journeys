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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/umrah/")({
  head: () => ({
    meta: [
      { title: "Umrah Packages 2026-27 from India | ₹98,000+ | AL KABEER" },
      {
        name: "description",
        content:
          "Affordable 15-day Budget, Deluxe & Super Deluxe Umrah packages from India starting at ₹98,000. Visa, flights, Makkah & Madinah hotels & Ziyarat since 1994.",
      },
      { property: "og:title", content: "Umrah Packages 2026-27 from India | ₹98,000+ | AL KABEER" },
      {
        property: "og:description",
        content:
          "15-day Budget, Deluxe and Super Deluxe Umrah packages from Mumbai, Gujarat and Kolkata. Complete arrangements for flights, visa, hotels, and Ziyarat.",
      },
      { property: "og:url", content: canonicalUrl("/umrah") },
      { property: "og:image", content: IMG.umrah1 },
      { name: "twitter:image", content: IMG.umrah1 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/umrah") }],
  }),
  component: UmrahIndex,
});

function UmrahIndex() {
  const [city, setCity] = React.useState<"all" | CityKey>(() => {
    if (typeof window === "undefined") return "all";
    const c = new URLSearchParams(window.location.search).get("city");
    return c === "mumbai" || c === "gujarat" || c === "kolkata" ? c : "all";
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (city === "all") params.delete("city");
    else params.set("city", city);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [city]);

  const branchLabel =
    city === "all" ? "Mumbai, Gujarat & Kolkata branches" : getPackageBranchLabel(city);
  const packages = React.useMemo(() => {
    if (city !== "all") return getPackages("umrah", city);
    const m = getPackages("umrah", "mumbai");
    const g = getPackages("umrah", "gujarat");
    const k = getPackages("umrah", "kolkata");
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

  return (
    <>
      <PageBanner
        title={`Umrah Packages`}
        subtitle={`Departures arranged by our ${branchLabel}.`}
        image={IMG.umrah1}
        crumb={`Umrah`}
      />

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            {`Umrah packages for ${label} pilgrims`}
          </h2>
          <p className="mt-2 font-heading text-sm font-bold uppercase tracking-[0.22em] text-primary sm:text-base">
            {`${label} departures`}
          </p>
          <div className="mx-auto mt-4 h-0.5 w-14 bg-gradient-to-r from-primary to-gold" />
          <p className="mt-4 text-base font-bold leading-relaxed text-primary/90 sm:text-lg">
            Select your city below to view our packages. Rates are per person and include airfare, visa, hotels, transport and meals as specified.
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

        {city === "kolkata" && (
          <div className="mt-5 flex justify-center">
            <a
              href="/kolkata-umrah-package-2027.pdf"
              download="KOLKATA UMRAH PACKAGE 2027.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download Kolkata Umrah Package 2027 (PDF)
            </a>
          </div>
        )}

        <FadeIn key={city}>
          <div className="mt-10 px-4 sm:px-10 relative">
            {packages.length > 0 ? (
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-4">
                  {packages.map((p) => (
                    <CarouselItem
                      key={p.id}
                      className="pl-4 md:basis-1/2 lg:basis-1/3"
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
                Packages for this city will be updated soon.
              </div>
            )}
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
