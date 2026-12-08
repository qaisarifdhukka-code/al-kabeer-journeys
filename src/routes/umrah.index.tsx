import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { CityTabs } from "@/components/CityTabs";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/umrah/")({
  head: () => ({
    meta: [
      { title: "Umrah Packages 2026-27 from India | ₹98,000+ | AL-KABEER" },
      {
        name: "description",
        content:
          "Affordable 15-day Budget, Deluxe & Super Deluxe Umrah packages from India starting at ₹98,000. Visa, flights, Makkah & Madinah hotels & Ziyarat since 1994.",
      },
      { property: "og:title", content: "Umrah Packages 2026-27 from India | ₹98,000+ | AL-KABEER" },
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
  const [city, setCity] = React.useState<CityKey>("mumbai");
  
  const branchLabel = getPackageBranchLabel(city);
  const packages = getPackages("umrah", city);
  const label = getPackageCityLabel(city);

  return (
    <>
      <PageBanner
        title={`Umrah Packages`}
        subtitle={`Departures arranged by our ${branchLabel}.`}
        image={IMG.umrah1}
        crumb={`Umrah`}
      />

      <Section>
        <SectionHeading
          eyebrow={`${label} departures`}
          title={`Umrah packages for ${label} pilgrims`}
          intro={`Select your city below to view our packages. Rates are per person and include airfare, visa, hotels, transport and meals as specified.`}
        />
        <div className="mt-9">
          <CityTabs active={city} onChange={setCity} />
        </div>

        <FadeIn key={city}>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.length > 0 ? (
              packages.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Packages for this city will be updated soon.
              </div>
            )}
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
