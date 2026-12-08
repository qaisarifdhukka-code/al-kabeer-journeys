import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { CityTabs } from "@/components/CityTabs";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { ZiyaratGuideSection } from "@/components/ZiyaratGuideSection";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/ziyarat/")({
  head: () => ({
    meta: [
      { title: "Ziyarat Tour Packages from India | Makkah & Sacred Sites" },
      {
        name: "description",
        content:
          "Guided Ziyarat tour packages from Mumbai, Kolkata & Gujarat to historic Islamic sites in Makkah, Madinah & sacred destinations. Flights, hotels & scholar guides.",
      },
      { property: "og:title", content: "Ziyarat Tour Packages from India | AL-KABEER" },
      {
        property: "og:description",
        content:
          "Guided Ziyarat tours to Makkah, Madinah, Baitul Muqaddas and sacred sites with complete flights, hotels, and AC transport.",
      },
      { property: "og:url", content: canonicalUrl("/ziyarat") },
      { property: "og:image", content: IMG.hero },
      { name: "twitter:image", content: IMG.hero },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/ziyarat") }],
  }),
  component: ZiyaratIndex,
});

function ZiyaratIndex() {
  const [city, setCity] = React.useState<CityKey>("mumbai");
  
  const branchLabel = getPackageBranchLabel(city);
  const packages = getPackages("ziyarat", city);
  const label = getPackageCityLabel(city);

  return (
    <>
      <PageBanner
        title={`Ziyarat Packages`}
        subtitle={`Departures arranged by our ${branchLabel}.`}
        image={IMG.hero}
        crumb={`Ziyarat`}
      />

      <Section>
        <SectionHeading
          eyebrow={`${label} departures`}
          title={`Ziyarat packages for ${label} pilgrims`}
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

      <ZiyaratGuideSection city={city} />
    </>
  );
}
